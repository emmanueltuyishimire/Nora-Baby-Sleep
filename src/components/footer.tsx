'use client';

import { useState, useEffect } from 'react';

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full py-6 mt-auto border-t">
      <div className="container text-center text-muted-foreground">
        <p>&copy; {year} norababysleep.store. All rights reserved.</p>
      </div>
    </footer>
  );
}
