
import { Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';

const navLinks = [
  { href: '/calculators', label: 'Calculators' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-sm bg-background/80">
      <div className="container flex items-center justify-between h-24">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <Image src="/logo.png" alt="Nora Baby Sleep Logo" width={80} height={80} className="w-20 h-20" />
          <span className="hidden text-xl font-bold sm:inline-block font-headline">Nora Baby Sleep</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <nav className="items-center hidden gap-6 text-sm font-medium md:flex" aria-label="Main Navigation">
            {navLinks.map(link => (
              <Link key={link.label} href={link.href} className="transition-colors text-muted-foreground hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open mobile menu">
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6 mt-8">
                  <Link href="/" className="flex items-center gap-2 mb-4">
                      <Image src="/logo.png" alt="Nora Baby Sleep Logo" width={56} height={56} className="w-14 h-14" />
                      <span className="text-xl font-bold font-headline">Nora Baby Sleep</span>
                  </Link>
                  {navLinks.map(link => (
                      <Link key={link.label} href={link.href} className="text-lg font-medium transition-colors text-muted-foreground hover:text-foreground">
                      {link.label}
                      </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
