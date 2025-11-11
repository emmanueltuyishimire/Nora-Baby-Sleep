'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { subMinutes, format } from 'date-fns';
import { Bed, User } from 'lucide-react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const ageGroups = [
  'Newborns (0–3 months)',
  'Infants (4–11 months)',
  'Toddlers (1–2 years)',
  'Preschoolers (3–5 years)',
  'School-age children (6–13 years)',
  'Teenagers (14–17 years)',
  'Young adults (18–25 years)',
  'Adults (26–64 years)',
  'Older adults (65+ years)',
] as const;

// Recommended cycles to match sleep hour guidelines (1.5h per cycle)
const recommendedCycles = {
  'Newborns (0–3 months)': { from: 9, to: 11 }, // 13.5h - 16.5h
  'Infants (4–11 months)': { from: 8, to: 10 }, // 12h - 15h
  'Toddlers (1–2 years)': { from: 7, to: 9 }, // 10.5h - 13.5h
  'Preschoolers (3–5 years)': { from: 7, to: 8 }, // 10.5h - 12h
  'School-age children (6–13 years)': { from: 6, to: 7 }, // 9h - 10.5h
  'Teenagers (14–17 years)': { from: 5, to: 6 }, // 7.5h - 9h
  'Young adults (18–25 years)': { from: 5, to: 6 }, // 7.5h - 9h
  'Adults (26–64 years)': { from: 5, to: 6 }, // 7.5h - 9h
  'Older adults (65+ years)': { from: 5, to: 5 }, // 7.5h
};

const formSchema = z.object({
  ageGroup: z.enum(ageGroups),
  wakeUpTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
});

type FormData = z.infer<typeof formSchema>;

interface Result {
  label: string;
  time: string;
  cycles: number;
}

export function IdealBedtimeCalculator() {
  const [results, setResults] = useState<Result[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageGroup: 'Adults (26–64 years)',
      wakeUpTime: '07:00',
    },
  });

  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.wakeUpTime.split(':').map(Number);
    const selectedTime = new Date();
    selectedTime.setHours(hours, minutes, 0, 0);

    const sleepLatency = 15; // Average time to fall asleep
    const cycleLength = 90;

    const ageCycles = recommendedCycles[data.ageGroup];
    let newResults: Result[] = [];
    
    for (let i = ageCycles.to; i >= ageCycles.from; i--) {
        if(i === 0) continue;
        let bedtime = subMinutes(selectedTime, cycleLength * i);
        bedtime = subMinutes(bedtime, sleepLatency);
        newResults.push({
            label: 'Go to bed at',
            time: format(bedtime, 'hh:mm a'),
            cycles: i
        });
    }

    setResults(newResults);
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Find Your Ideal Bedtime</CardTitle>
              <CardDescription>Enter your age and desired wake-up time to get started.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                  control={form.control}
                  name="ageGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age Group</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <User className="w-4 h-4 mr-2" />
                            <SelectValue placeholder="Select an age group" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ageGroups.map(group => (
                            <SelectItem key={group} value={group}>{group}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              
              <FormField
                control={form.control}
                name="wakeUpTime"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>I need to wake up at...</FormLabel>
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
              <Bed className="w-5 h-5 mr-2" />
              Calculate Ideal Bedtimes
            </Button>
          </div>
        </form>
      </Form>
      
      {results.length > 0 && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>Optimal Bedtimes</CardTitle>
            <CardDescription>
                To wake up refreshed at your desired time, you should aim to be in bed at one of the following times:
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.map((result, index) => (
              <div key={index}>
                <div className="flex items-center justify-between p-4 rounded-lg bg-accent">
                    <div>
                        <p className="text-sm text-muted-foreground">{result.label}</p>
                        <p className="text-2xl font-bold text-primary">{result.time}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">{result.cycles} Sleep Cycles</p>
                        <p className="font-bold">~ {result.cycles * 1.5} hours of sleep</p>
                    </div>
                </div>
              </div>
            ))}
             <p className="pt-4 text-xs text-center text-muted-foreground">
                These times include an average of 15 minutes to fall asleep. Adjust if you know it takes you longer.
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
