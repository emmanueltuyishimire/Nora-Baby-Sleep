import { Moon } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-sm bg-background/80">
      <div className="container flex items-center h-16">
        <Link href="/" className="flex items-center gap-2">
          <Moon className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold font-headline">Nora Baby Sleep</span>
        </Link>
      </div>
    </header>
  );
}
