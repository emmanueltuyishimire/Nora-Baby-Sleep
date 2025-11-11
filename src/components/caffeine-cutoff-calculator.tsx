'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { subHours, format } from 'date-fns';
import { Coffee, Siren } from 'lucide-react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const formSchema = z.object({
  bedtime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  sensitivity: z.enum(['average', 'fast', 'slow']),
});

type FormData = z.infer<typeof formSchema>;

const clearanceHours = {
  average: 9,
  fast: 7,
  slow: 11,
};

export function CaffeineCutoffCalculator() {
  const [cutoffTime, setCutoffTime] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bedtime: '23:00',
      sensitivity: 'average',
    },
  });

  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.bedtime.split(':').map(Number);
    const bedtimeDate = new Date();
    bedtimeDate.setHours(hours, minutes, 0, 0);

    const hoursToSubtract = clearanceHours[data.sensitivity];
    const resultTime = subHours(bedtimeDate, hoursToSubtract);

    setCutoffTime(format(resultTime, 'hh:mm a'));
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Find Your Caffeine Cutoff</CardTitle>
              <CardDescription>Enter your desired bedtime and caffeine sensitivity to find your personalized cutoff time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="bedtime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Desired Bedtime</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="sensitivity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Caffeine Sensitivity</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="fast">Fast Metabolizer (less sensitive)</SelectItem>
                          <SelectItem value="average">Average Metabolizer</SelectItem>
                          <SelectItem value="slow">Slow Metabolizer (more sensitive)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
          
           <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Coffee className="w-5 h-5 mr-2" />
              Calculate Caffeine Cutoff
            </Button>
          </div>
        </form>
      </Form>
      
      {cutoffTime && (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <div className="flex justify-center mb-2">
                <div className="p-3 rounded-full bg-destructive/10">
                    <Siren className="w-8 h-8 text-destructive" />
                </div>
            </div>
            <CardTitle className="text-2xl">Your Caffeine "Last Call" Is</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-6xl font-bold text-primary">
              {cutoffTime}
            </p>
            <p className="mt-2 text-muted-foreground">
              For optimal sleep, you should avoid consuming caffeine after this time.
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
