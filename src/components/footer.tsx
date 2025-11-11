'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full py-8 mt-auto border-t">
      <div className="container text-center">
        <div className="flex flex-col items-center justify-center gap-4 mb-6 md:flex-row text-muted-foreground">
            <Link href="/about" className="transition-colors hover:text-primary" rel="nofollow">About Us</Link>
            <Link href="/contact" className="transition-colors hover:text-primary" rel="nofollow">Contact</Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-primary" rel="nofollow">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-primary" rel="nofollow">Privacy Policy</Link>
            <Link href="/disclaimer" className="transition-colors hover:text-primary" rel="nofollow">Disclaimer</Link>
        </div>
        <p className="text-sm text-muted-foreground">&copy; {year || new Date().getFullYear()} Nora Baby Sleep. All rights reserved.</p>
      </div>
    </footer>
  );
}
