'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Percent, Gauge } from 'lucide-react';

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
import { Separator } from './ui/separator';

const sleepEfficiencySchema = z.object({
  timeInBedHours: z.coerce.number().min(0, "Must be positive").max(24, "Cannot exceed 24"),
  timeInBedMinutes: z.coerce.number().min(0, "Must be positive").max(59, "Cannot exceed 59"),
  timeAsleepHours: z.coerce.number().min(0, "Must be positive").max(24, "Cannot exceed 24"),
  timeAsleepMinutes: z.coerce.number().min(0, "Must be positive").max(59, "Cannot exceed 59"),
}).refine(data => {
  const timeInBedTotalMinutes = (data.timeInBedHours || 0) * 60 + (data.timeInBedMinutes || 0);
  const timeAsleepTotalMinutes = (data.timeAsleepHours || 0) * 60 + (data.timeAsleepMinutes || 0);
  return timeAsleepTotalMinutes <= timeInBedTotalMinutes;
}, {
  message: "Time asleep cannot be greater than time in bed.",
  path: ["timeAsleepHours"], // You can point to a specific field
});

type SleepEfficiencyFormData = z.infer<typeof sleepEfficiencySchema>;

export function SleepEfficiencyCalculator() {
  const [efficiency, setEfficiency] = useState<number | null>(null);

  const form = useForm<SleepEfficiencyFormData>({
    resolver: zodResolver(sleepEfficiencySchema),
    defaultValues: {
      timeInBedHours: 8,
      timeInBedMinutes: 0,
      timeAsleepHours: 7,
      timeAsleepMinutes: 0,
    },
  });

  const onSubmit = (data: SleepEfficiencyFormData) => {
    const timeInBedTotalMinutes = (data.timeInBedHours || 0) * 60 + (data.timeInBedMinutes || 0);
    const timeAsleepTotalMinutes = (data.timeAsleepHours || 0) * 60 + (data.timeAsleepMinutes || 0);

    if (timeInBedTotalMinutes === 0) {
      setEfficiency(0);
      return;
    }
    
    const calculatedEfficiency = (timeAsleepTotalMinutes / timeInBedTotalMinutes) * 100;
    setEfficiency(parseFloat(calculatedEfficiency.toFixed(1)));
  };
  
  const getEfficiencyInterpretation = (score: number | null) => {
    if (score === null) return '';
    if (score >= 90) return { text: "Excellent. Your sleep is very efficient.", color: "text-green-600"};
    if (score >= 85) return { text: "Good. Your sleep is efficient.", color: "text-green-500"};
    if (score >= 80) return { text: "Fair. There might be room for improvement.", color: "text-yellow-500"};
    return { text: "Poor. Consider looking into your sleep habits.", color: "text-destructive"};
  }
  
  const interpretation = getEfficiencyInterpretation(efficiency);


  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Calculate Your Sleep Efficiency</CardTitle>
              <CardDescription>Enter the total time you spent in bed and the time you were actually asleep.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="p-4 border rounded-lg">
                  <FormLabel>Total Time Spent in Bed</FormLabel>
                  <div className="flex items-center gap-2 mt-2">
                    <FormField
                      control={form.control}
                      name="timeInBedHours"
                      render={({ field }) => (
                        <FormItem>
                           <FormLabel className="text-xs">Hours</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 8" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="timeInBedMinutes"
                      render={({ field }) => (
                        <FormItem>
                           <FormLabel className="text-xs">Minutes</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 30" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <FormLabel>Total Time Actually Asleep</FormLabel>
                  <div className="flex items-center gap-2 mt-2">
                    <FormField
                      control={form.control}
                      name="timeAsleepHours"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs">Hours</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 7" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="timeAsleepMinutes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs">Minutes</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 15" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </div>
              <FormMessage>
                {form.formState.errors.timeAsleepHours?.message}
              </FormMessage>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Percent className="w-5 h-5 mr-2" />
              Calculate Sleep Efficiency
            </Button>
          </div>
        </form>
      </Form>
      
      {efficiency !== null && (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Your Sleep Efficiency Score Is</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-6xl font-bold ${interpretation.color}`}>
              {efficiency}%
            </p>
            <p className={`mt-2 font-semibold ${interpretation.color}`}>
              {interpretation.text}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
