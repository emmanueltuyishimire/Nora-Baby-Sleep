'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addMinutes, format } from 'date-fns';
import { Baby, Clock } from 'lucide-react';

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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

type AgeUnit = 'weeks' | 'months';

const formSchema = z.object({
  ageUnit: z.enum(['weeks', 'months']),
  age: z.coerce.number().min(0, "Age must be positive"),
  wakeUpTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
});

type FormData = z.infer<typeof formSchema>;

interface Result {
  label: string;
  startTime: string;
  endTime: string;
  wakeWindow: string;
}

const wakeWindows = [
  { ageMonths: 2, naps: 4, windows: [75, 90, 90, 90, 105], napLengths: [60, 60, 60, 30] }, // ~8 weeks
  { ageMonths: 3, naps: 3, windows: [90, 105, 105, 120], napLengths: [75, 75, 45] },
  { ageMonths: 4, naps: 3, windows: [105, 120, 120, 135], napLengths: [90, 90, 45] },
  { ageMonths: 6, naps: 3, windows: [120, 135, 135, 150], napLengths: [90, 90, 30] },
  { ageMonths: 7, naps: 2, windows: [150, 180, 210], napLengths: [75, 75] },
  { ageMonths: 10, naps: 2, windows: [180, 210, 240], napLengths: [75, 75] },
  { ageMonths: 14, naps: 1, windows: [300, 330], napLengths: [120] },
  { ageMonths: 18, naps: 1, windows: [330, 360], napLengths: [120] },
];

const getSleepData = (age: number, unit: AgeUnit) => {
  const ageInMonths = unit === 'weeks' ? age / 4.345 : age;
  if (ageInMonths <= 2) return wakeWindows[0]; // Up to ~8 weeks
  if (ageInMonths <= 3) return wakeWindows[1];
  if (ageInMonths <= 6) return wakeWindows[2];
  if (ageInMonths < 7) return wakeWindows[3]; // 6-7 months
  if (ageInMonths <= 12) return wakeWindows[4];
  if (ageInMonths <= 15) return wakeWindows[5]; // Transition period
  return wakeWindows[6]; // 15+ months
};

const formatMinutes = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
        return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
}


export function BabyNapCalculator() {
  const [results, setResults] = useState<Result[]>([]);
  const [ageUnit, setAgeUnit] = useState<AgeUnit>('months');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageUnit: 'months',
      age: 4,
      wakeUpTime: '07:00',
    },
  });

  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.wakeUpTime.split(':').map(Number);
    let currentTime = new Date();
    currentTime.setHours(hours, minutes, 0, 0);

    const sleepData = getSleepData(data.age, data.ageUnit);
    let newResults: Result[] = [];
    
    for (let i = 0; i < sleepData.naps; i++) {
        const wakeWindowMins = sleepData.windows[i];
        const napStart = addMinutes(currentTime, wakeWindowMins);
        
        const napLengthMins = sleepData.napLengths[i];
        const napEnd = addMinutes(napStart, napLengthMins);
        
        newResults.push({
            label: `Nap ${i + 1}`,
            startTime: format(napStart, 'hh:mm a'),
            endTime: format(napEnd, 'hh:mm a'),
            wakeWindow: formatMinutes(wakeWindowMins)
        });
        
        currentTime = napEnd;
    }

    setResults(newResults);
  };
  
  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Plan Your Baby's Naps</CardTitle>
              <CardDescription>Enter your baby's age and wake-up time to generate a nap schedule.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <FormField
                control={form.control}
                name="ageUnit"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Age In</FormLabel>
                    <RadioGroup
                      onValueChange={(value) => {
                        field.onChange(value);
                        setAgeUnit(value as AgeUnit);
                      }}
                      defaultValue={field.value}
                      className="flex gap-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="weeks" id="weeks" />
                        </FormControl>
                        <FormLabel htmlFor="weeks" className="font-normal">Weeks</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="months" id="months" />
                        </FormControl>
                        <FormLabel htmlFor="months" className="font-normal">Months</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormItem>
                )}
              />

              <div className="flex items-end gap-4">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Baby's Age in {ageUnit}</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="wakeUpTime"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Morning Wake-Up Time</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

            </CardContent>
          </Card>
          
           <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Clock className="w-5 h-5 mr-2" />
              Calculate Nap Schedule
            </Button>
          </div>
        </form>
      </Form>
      
      {results.length > 0 && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>Suggested Nap Schedule</CardTitle>
            <CardDescription>
                Based on your inputs, here is a possible nap schedule for your day.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.map((result, index) => (
              <div key={index}>
                <div className="flex items-center justify-between p-4 rounded-lg bg-accent">
                    <div>
                        <p className="text-sm text-muted-foreground">{result.label} (after {result.wakeWindow} awake)</p>
                        <p className="text-2xl font-bold text-primary">{result.startTime} – {result.endTime}</p>
                    </div>
                </div>
              </div>
            ))}
             <p className="pt-4 text-xs text-center text-muted-foreground">
                This is a guide. Watch your baby for sleepy cues and adjust as needed. Wake windows often increase as the day goes on.
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
