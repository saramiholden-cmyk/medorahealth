# Welcome to MediGuide

Hi! This guide is for you, the builder. Your dad worked with an AI assistant to put together everything else — the technical specs, the milestones, all of that. This file is just for you.

One thing to know upfront: every time you open Claude Code, it's a fresh start. The model doesn't remember your last session. That's why the spec files exist — they're how Claude remembers the project. Anything important about how *you* like to work, you'll have to mention each time, or write into the specs.

You built something real. The version of MediGuide you made on base44 is the starting point for what we're about to do next, which is rebuild it as a serious app that parents could actually use.

## What's different now

A few things changed, and they matter:

1. **No more base44.** You now own all the code. It lives on GitHub, runs on Vercel, talks to Claude through your own API key. If base44 disappeared tomorrow, your app wouldn't notice.

2. **Some features got cut.** The interaction checker and the AI dosage calculator are gone for now. They're not gone because they were bad ideas — they were good ideas — but they relied on AI to make up medical facts, and that's not safe enough. We'll rebuild them properly later.

3. **We're going to be slower and more careful with content.** Every medication that appears in this app will be hand-written by you, reviewed by your dad, and based on real sources. This is the hard part. It's also the part that makes the app real.

4. **The plan is six milestones.** Look at `MILESTONES.md`. Each one is roughly a weekend. Don't try to do two in one weekend — just because you can doesn't mean you should. Each milestone ends with something that works.

## How to work with Claude Code

Claude Code is a tool that runs in your terminal. You can tell it what you want to build, and it writes the code with you. It's like pair-programming with someone who's read every React tutorial.

To start a session:
1. Open the terminal in the project folder
2. Type `claude` and press Enter
3. Tell it which milestone you're working on (e.g. "Let's do Milestone 2, family profiles")

Claude Code will read the spec files (CLAUDE.md, MILESTONES.md, etc.) and know what to do. It will probably ask you clarifying questions. Answer them honestly — "I don't know" is a fine answer.

## Things to remember

**Ask before you delete.** If Claude Code wants to remove the disclaimer modal because it's "annoying for the demo," say no. Those disclaimers are part of the product.

**Test on your phone.** This is a mobile app first. After every milestone, open it on your phone (or an iPad). If it looks broken, fix it before moving on.

**Read what you wrote tomorrow.** When you curate a medication, write the content, save it, and come back the next day. Read it like you're a parent who doesn't know anything about that medication. Is it clear? Is it scary in a useful way (about real risks) or scary in a useless way (medical jargon)? Edit it.

**Talk to a pharmacist.** Seriously. Swiss pharmacists are friendly and the counter at any Apotheke will help you with one or two specific questions if you're polite. "I'm building a school project to help parents understand medicine, can you tell me what the most common questions you get about Paracetamol-Saft are?" — that's a great question to ask.

## What to do when you're stuck

In order:
1. Look at the existing code. Whatever you're trying to add, there's probably a similar thing already.
2. Ask Claude Code. Be specific: not "this doesn't work" but "the family member form submits but the new entry doesn't appear in the list — what's wrong?"
3. Ask your dad.
4. Take a break. Most coding problems are easier after dinner.

## What success looks like

V1 is done when a parent — like, your mom, or your friend's mom, or a stranger in a coffee shop — can:

- Sign in with their email
- Add their kids to their family
- Take a photo of a medicine box and learn what it is, in their language
- Log when they gave their kid a dose

And feel confident enough to keep using it.

That's the goal. Not "an app with every feature." A small app with the right features, that works.

You've got this.
