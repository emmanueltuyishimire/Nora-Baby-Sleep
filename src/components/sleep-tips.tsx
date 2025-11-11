'use client';

import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface SleepTipsProps {
  tips: string[];
  isLoading: boolean;
}

export function SleepTips({ tips, isLoading }: SleepTipsProps) {

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Skeleton className="w-5 h-5 rounded-full" />
            <Skeleton className="w-full h-4" />
          </div>
          <div className="flex items-start space-x-3">
            <Skeleton className="w-5 h-5 rounded-full" />
            <Skeleton className="w-4/5 h-4" />
          </div>
          <div className="flex items-start space-x-3">
            <Skeleton className="w-5 h-5 rounded-full" />
            <Skeleton className="w-full h-4" />
          </div>
        </div>
      );
    }

    if (tips.length > 0) {
      return (
        <ul className="space-y-3">
          {tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex items-center justify-center w-5 h-5 mt-1 rounded-full bg-primary/20 text-primary">
                <span className="text-xs font-bold">{index + 1}</span>
              </span>
              <p className="flex-1 text-sm">{tip}</p>
            </li>
          ))}
        </ul>
      );
    }
    
    return null;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-primary" />
          <div>
            <CardTitle>Personalized Sleep Tips</CardTitle>
            <CardDescription>AI-generated advice based on your data.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
