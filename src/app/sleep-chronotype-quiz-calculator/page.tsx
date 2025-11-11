'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle } from 'lucide-react';

export default function SleepChronotypeQuizRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/circadian-rhythm-calculator');
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[50vh] px-4 py-8 md:py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <LoaderCircle className="w-12 h-12 text-primary animate-spin" />
        <h1 className="text-2xl font-bold tracking-tighter md:text-3xl">Redirecting...</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          The Chronotype Quiz has been merged with our Circadian Rhythm Calculator. Redirecting you now...
        </p>
      </div>
    </div>
  );
}
