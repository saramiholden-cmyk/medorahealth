# MediGuide — Database Schema

Supabase Postgres. All tables have row-level security (RLS) enabled. Users can only see and modify their own data.

Apply each table's SQL in the Supabase SQL editor in order. Do not skip the RLS policies — they are not optional.

---

## Conventions

- `id` is `uuid`, default `gen_random_uuid()`
- `created_at` and `updated_at` are `timestamptz`, default `now()`
- `user_id` is `uuid`, foreign key to `auth.users(id)`, never null
- All tables have an `updated_at` trigger that auto-bumps on update

Create the trigger function once before any tables:

```sql
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;
```

---

## Table: `family_members`

A user's family members. The user themselves is also a row in this table (with role = 'self').

```sql
create table public.family_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  role text not null check (role in ('self', 'partner', 'child', 'other')),
  date_of_birth date,
  weight_kg numeric(5,2),
  allergies text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index family_members_user_id_idx on public.family_members(user_id);

create trigger family_members_updated_at
  before update on public.family_members
  for each row execute function public.set_updated_at();

alter table public.family_members enable row level security;

create policy "Users can view their own family members"
  on public.family_members for select
  using (auth.uid() = user_id);

create policy "Users can insert their own family members"
  on public.family_members for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own family members"
  on public.family_members for update
  using (auth.uid() = user_id);

create policy "Users can delete their own family members"
  on public.family_members for delete
  using (auth.uid() = user_id);
```

**Notes:**
- `date_of_birth` is required when role = 'child' (enforce in app, not DB — keeps the schema simple)
- `weight_kg` is optional but useful for pediatric dosing context (display only — we don't auto-calculate doses)
- `allergies` is free text in V1. Structured allergies (with auto-warnings) is V2.

---

## Table: `dose_logs`

Every dose given, skipped, or otherwise tracked. Append-only in spirit — users can edit a recent entry (typo correction) but the audit trail matters for medical context.

```sql
create table public.dose_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  family_member_id uuid references public.family_members(id) on delete set null,
  medication_id text not null,
  medication_name text not null,
  outcome text not null check (outcome in ('given', 'skipped', 'vomited', 'refill_needed')),
  amount text,
  taken_at timestamptz not null default now(),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index dose_logs_user_id_idx on public.dose_logs(user_id);
create index dose_logs_family_member_id_idx on public.dose_logs(family_member_id);
create index dose_logs_taken_at_idx on public.dose_logs(taken_at desc);

create trigger dose_logs_updated_at
  before update on public.dose_logs
  for each row execute function public.set_updated_at();

alter table public.dose_logs enable row level security;

create policy "Users can view their own dose logs"
  on public.dose_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert their own dose logs"
  on public.dose_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own dose logs"
  on public.dose_logs for update
  using (auth.uid() = user_id);

create policy "Users can delete their own dose logs"
  on public.dose_logs for delete
  using (auth.uid() = user_id);
```

**Notes:**
- `medication_id` is the ID from our curated `src/data/medications.ts` file, not a foreign key. Medications are app-bundled, not DB-stored, so we denormalize the name into `medication_name` for history readability (if a medication is later removed from the curated set, old logs still show what was logged).
- `family_member_id` is nullable: a user can log a dose for a "guest" (e.g. a visiting child) without creating a profile.
- `taken_at` is when the dose was *taken*, not when it was logged. Defaults to now but is editable.
- `amount` is free text in V1 ("5ml", "1 tablet", "half a sachet"). Structured amounts is V2.

---

## Table: `medication_requests`

When a user scans a medication that isn't in our curated DB, they can request we add it. This is our curation backlog.

```sql
create table public.medication_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  identified_name text,
  identified_active_ingredient text,
  identified_gtin text,
  user_note text,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'added', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index medication_requests_status_idx on public.medication_requests(status);

create trigger medication_requests_updated_at
  before update on public.medication_requests
  for each row execute function public.set_updated_at();

alter table public.medication_requests enable row level security;

create policy "Users can view their own requests"
  on public.medication_requests for select
  using (auth.uid() = user_id);

create policy "Users can insert requests"
  on public.medication_requests for insert
  with check (auth.uid() = user_id or user_id is null);
```

**Notes:**
- `user_id` is nullable so anonymous (logged-out) users can also submit requests
- Only the requester can read their own request. There's no public visibility.
- Admin access for the builder/father to review the backlog will be via Supabase Studio for V1 (no admin UI yet)

---

## What's NOT in V1

Things we'll need later but deliberately don't build now:

- **`medications` table.** Curated content is bundled in the app code, not the DB. This is intentional — content updates ship via deploy, which is reviewed. A DB-driven medication store would let bad data leak in.
- **`drug_interactions` table.** No interactions feature in V1.
- **`reminders` table.** No reminders feature in V1.
- **Shared family access.** Two parents on one family is V2. For V1, each parent has their own account and their own family list. They'll duplicate effort. That's fine for V1.
- **Audit log.** Dose logs have created_at/updated_at but no edit history. If a log is edited, we don't preserve the old version. Fine for V1, will likely need to revisit for medical-grade audit.

---

## Migrations strategy

For V1, run SQL by hand in the Supabase SQL editor when applying schema changes. Save each applied migration as `supabase/migrations/NNNN_description.sql` in the repo for record-keeping, even though we're not using a migration tool yet.

When V1 ships, consider adopting the [Supabase CLI](https://supabase.com/docs/guides/cli) for proper migration management.
