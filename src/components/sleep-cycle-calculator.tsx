
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addMinutes, format, subMinutes } from 'date-fns';
import { ArrowRight, Bed, Clock, Recycle } from 'lucide-react';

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
import { Separator } from './ui/separator';

type CalculationMode = 'bedtime' | 'wakeup';

const formSchema = z.object({
  mode: z.enum(['bedtime', 'wakeup']),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
});

type FormData = z.infer<typeof formSchema>;

interface Result {
  label: string;
  time: string;
  cycles: number;
}

export function SleepCycleCalculator() {
  const [results, setResults] = useState<Result[]>([]);
  const [mode, setMode] = useState<CalculationMode>('wakeup');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mode: 'wakeup',
      time: '23:00',
    },
  });

  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.time.split(':').map(Number);
    const selectedTime = new Date();
    selectedTime.setHours(hours, minutes, 0, 0);

    const sleepLatency = 15; // Average time to fall asleep
    const cycleLength = 90;

    let newResults: Result[] = [];

    if (data.mode === 'wakeup') {
      // Calculate wake-up times from a set bedtime
      const sleepTime = addMinutes(selectedTime, sleepLatency);
      for (let i = 6; i >= 4; i--) {
        const wakeTime = addMinutes(sleepTime, cycleLength * i);
        newResults.push({
          label: `Wake up at`,
          time: format(wakeTime, 'hh:mm a'),
          cycles: i
        });
      }
    } else {
      // Calculate bedtimes from a set wake-up time
      for (let i = 6; i >= 4; i--) {
        let bedtime = subMinutes(selectedTime, cycleLength * i);
        bedtime = subMinutes(bedtime, sleepLatency);
        newResults.push({
          label: 'Go to bed at',
          time: format(bedtime, 'hh:mm a'),
          cycles: i
        });
      }
    }

    setResults(newResults);
  };
  
  const watchedMode = form.watch('mode');

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Plan Your Sleep</CardTitle>
              <CardDescription>Calculate your ideal bedtime or wake-up time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="mode"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <RadioGroup
                      onValueChange={(value) => {
                        field.onChange(value);
                        setMode(value as CalculationMode);
                        if(value === 'wakeup') {
                            form.setValue('time', '23:00');
                        } else {
                            form.setValue('time', '07:00');
                        }
                      }}
                      defaultValue={field.value}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="wakeup" id="wakeup" />
                        </FormControl>
                        <FormLabel htmlFor="wakeup" className="font-normal">I want to go to bed at...</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="bedtime" id="bedtime" />
                        </FormControl>
                        <FormLabel htmlFor="bedtime" className="font-normal">I need to wake up at...</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormItem>
                )}
              />

              <div className="flex items-end gap-4">
                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>
                        {watchedMode === 'wakeup' ? 'Bedtime' : 'Wake-up Time'}
                      </FormLabel>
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
              <Recycle className="w-5 h-5 mr-2" />
              Calculate
            </Button>
          </div>
        </form>
      </Form>
      
      {results.length > 0 && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>
                {mode === 'wakeup' ? "Optimal Wake-up Times" : "Optimal Bedtimes"}
            </CardTitle>
            <CardDescription>
                {mode === 'wakeup' 
                ? "To feel rested, you should try to wake up at one of the following times:"
                : "To wake up refreshed, you should aim to fall asleep at one of the following times:"
                }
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
                        <p className="text-sm text-muted-foreground">Sleep Cycles</p>
                        <p className="font-bold">{result.cycles}</p>
                    </div>
                </div>
                {index < results.length - 1 && <Separator className="my-4"/>}
              </div>
            ))}
             <p className="pt-4 text-xs text-center text-muted-foreground">
                Calculations are based on an average 15-minute sleep latency and 90-minute sleep cycles.
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
    