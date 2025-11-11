'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { differenceInMinutes } from 'date-fns';
import { Timer } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const sleepLatencySchema = z.object({
  bedTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  asleepTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
});

type SleepLatencyFormData = z.infer<typeof sleepLatencySchema>;

export function SleepLatencyCalculator() {
  const [latency, setLatency] = useState<number | null>(null);

  const form = useForm<SleepLatencyFormData>({
    resolver: zodResolver(sleepLatencySchema),
    defaultValues: {
      bedTime: '22:30',
      asleepTime: '22:45',
    },
  });

  const onSubmit = (data: SleepLatencyFormData) => {
    const [bedH, bedM] = data.bedTime.split(':').map(Number);
    const [asleepH, asleepM] = data.asleepTime.split(':').map(Number);

    const bedDate = new Date();
    bedDate.setHours(bedH, bedM, 0, 0);
    
    const asleepDate = new Date();
    asleepDate.setHours(asleepH, asleepM, 0, 0);

    if (asleepDate < bedDate) {
      asleepDate.setDate(asleepDate.getDate() + 1);
    }
    
    const latencyInMinutes = differenceInMinutes(asleepDate, bedDate);
    setLatency(latencyInMinutes);
  };
  
  const getLatencyInterpretation = (score: number | null) => {
    if (score === null) return null;
    if (score < 5) return { text: "Very Low Latency. This might indicate significant sleep debt.", color: "text-orange-500"};
    if (score <= 20) return { text: "Healthy Latency. You're falling asleep in a healthy amount of time.", color: "text-green-600"};
    if (score <= 40) return { text: "Slightly Elevated. It's taking you a bit longer than ideal to fall asleep.", color: "text-yellow-500"};
    return { text: "High Latency. This could be a sign of insomnia or poor sleep hygiene.", color: "text-destructive"};
  }
  
  const interpretation = getLatencyInterpretation(latency);


  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Measure Your Sleep Latency</CardTitle>
              <CardDescription>Enter the time you went to bed and the time you fell asleep.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="bedTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time You Went to Bed</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="asleepTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time You Fell Asleep</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Timer className="w-5 h-5 mr-2" />
              Calculate Sleep Latency
            </Button>
          </div>
        </form>
      </Form>
      
      {latency !== null && interpretation && (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Your Sleep Latency Is</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-6xl font-bold ${interpretation.color}`}>
              {latency} minutes
            </p>
            <p className={`mt-2 font-semibold ${interpretation.color}`}>
              {interpretation.text}
            </p>
            <p className="pt-4 text-xs text-center text-muted-foreground">
              A healthy sleep latency for adults is typically 10-20 minutes.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
