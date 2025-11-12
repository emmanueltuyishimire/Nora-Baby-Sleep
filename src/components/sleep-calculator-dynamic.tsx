'use client';

import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SleepCalculator = dynamic(
  () => import('@/components/sleep-calculator').then(mod => mod.SleepCalculator),
  { 
    ssr: false,
    loading: () => (
       <Card>
        <CardHeader>
          <CardTitle>Calculate Your Sleep Debt</CardTitle>
          <CardDescription>Enter your age group and daily schedule to calculate your sleep debt.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
            {Array.from({length: 7}).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
          </div>
          <Skeleton className="h-20 w-full" />
           <div className="flex justify-center">
              <Skeleton className="h-11 w-56" />
          </div>
        </CardContent>
      </Card>
    )
  }
);

export function SleepCalculatorDynamic() {
    return <SleepCalculator />;
}
