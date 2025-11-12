'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addMinutes, format } from 'date-fns';
import { Clock, Zap, BrainCircuit } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
});

type FormData = z.infer<typeof formSchema>;

interface Result {
  label: string;
  wakeUpTime: string;
  duration: string;
  benefit: string;
  icon: React.ReactNode;
}

export function NapDurationCalculator() {
  const [results, setResults] = useState<Result[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startTime: format(new Date(), 'HH:mm'),
    },
  });
  
  useEffect(() => {
    form.setValue('startTime', format(new Date(), 'HH:mm'));
  }, [form]);


  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.startTime.split(':').map(Number);
    const napStartTime = new Date();
    napStartTime.setHours(hours, minutes, 0, 0);

    const sleepLatency = 10; // Average time to fall asleep in minutes

    // Power Nap
    const powerNapDuration = 20;
    const powerNapWakeUp = addMinutes(napStartTime, sleepLatency + powerNapDuration);
    
    // Full Cycle Nap
    const cycleNapDuration = 90;
    const cycleNapWakeUp = addMinutes(napStartTime, sleepLatency + cycleNapDuration);

    setResults([
      {
        label: 'Power Nap',
        wakeUpTime: format(powerNapWakeUp, 'hh:mm a'),
        duration: `${powerNapDuration} min sleep`,
        benefit: 'Boosts alertness and concentration.',
        icon: <Zap className="w-6 h-6 text-yellow-500" />
      },
      {
        label: 'Full Sleep Cycle',
        wakeUpTime: format(cycleNapWakeUp, 'hh:mm a'),
        duration: `${cycleNapDuration} min sleep`,
        benefit: 'Improves memory and creativity.',
        icon: <BrainCircuit className="w-6 h-6 text-sky-500" />
      },
    ]);
  };

  if (!isClient) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Plan Your Perfect Nap</CardTitle>
                <CardDescription>Enter the time you plan to lie down to see your optimal wake-up times.</CardDescription>
            </CardHeader>
            <CardContent>
                <Skeleton className="h-10 w-full" />
                 <div className="flex justify-center mt-8">
                    <Skeleton className="h-11 w-64" />
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Plan Your Perfect Nap</CardTitle>
              <CardDescription>Enter the time you plan to lie down to see your optimal wake-up times.</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>I plan to nap at...</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
           <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Clock className="w-5 h-5 mr-2" />
              Calculate Nap Wake-Up Times
            </Button>
          </div>
        </form>
      </Form>
      
      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in-0 duration-500">
            {results.map((result) => (
            <Card key={result.label}>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="flex items-center justify-center p-2 rounded-full bg-accent">
                        {result.icon}
                    </div>
                    <div>
                        <CardTitle>{result.label}</CardTitle>
                        <CardDescription>{result.benefit}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground">Set your alarm for</p>
                    <p className="text-4xl font-bold text-primary">{result.wakeUpTime}</p>
                    <p className="text-xs text-muted-foreground">({result.duration})</p>
                </CardContent>
            </Card>
            ))}
        </div>
      )}
       <p className="pt-4 text-xs text-center text-muted-foreground">
        Calculations include an average of 10 minutes to fall asleep. Waking up from a 45-60 minute nap is often difficult, which is why it's not recommended here.
      </p>
    </div>
  );
}
