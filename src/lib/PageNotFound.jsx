import { Link } from 'react-router-dom';
import { Pill, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="bg-[#6184c2] rounded-2xl inline-flex items-center justify-center h-20 w-20 mx-auto">
          <Pill className="h-10 w-10 text-white" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-4xl text-foreground mb-2">404</h1>
          <p className="text-muted-foreground font-body">
            Diese Seite wurde nicht gefunden / Page not found
          </p>
        </div>
        <Link to="/">
          <Button className="gap-2">
            <HomeIcon className="h-4 w-4" />
            Zurück zur Startseite / Back home
          </Button>
        </Link>
      </div>
    </div>
  );
}
