'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addMinutes, format, differenceInMinutes, parse } from 'date-fns';
import { ToyBrick, Clock, Bed, Plus, Trash } from 'lucide-react';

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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';

const napSchema = z.object({
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
});

const formSchema = z.object({
  age: z.coerce.number().min(12, "Age must be 12 months or older.").max(48, "For children over 48 months, sleep needs vary widely."),
  napOption: z.enum(['two_naps', 'one_nap', 'no_naps', 'custom']),
  wakeUpTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  naps: z.array(napSchema),
}).refine(data => {
    if (data.naps.length > 0) {
        const wakeUpTime = parse(data.wakeUpTime, 'HH:mm', new Date());
        const firstNapStart = parse(data.naps[0].startTime, 'HH:mm', new Date());
        if (firstNapStart < wakeUpTime) return false;
    }
    for (let i = 0; i < data.naps.length; i++) {
        const napStart = parse(data.naps[i].startTime, 'HH:mm', new Date());
        const napEnd = parse(data.naps[i].endTime, 'HH:mm', new Date());
        if (napEnd < napStart) return false;
        if (i > 0) {
            const prevNapEnd = parse(data.naps[i-1].endTime, 'HH:mm', new Date());
            if (napStart < prevNapEnd) return false;
        }
    }
    return true;
}, {
    message: "Nap times must be in chronological order and after wake-up.",
    path: ["naps"],
});


type FormData = z.infer<typeof formSchema>;

interface Result {
  totalSleep: string;
  idealBedtime: string;
  recommendation: string;
}

const getWakeWindow = (age: number) => {
    if (age <= 15) return 240; // 4 hours
    if (age <= 18) return 270; // 4.5 hours
    if (age <= 24) return 300; // 5 hours
    if (age <= 36) return 330; // 5.5 hours
    return 360; // 6 hours
};

const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
};


export function ToddlerSleepCalculator() {
  const [result, setResult] = useState<Result | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 24,
      napOption: 'one_nap',
      wakeUpTime: '07:00',
      naps: [{ startTime: '13:00', endTime: '15:00' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "naps"
  });

  const napOption = form.watch('napOption');

  const handleNapOptionChange = (value: 'two_naps' | 'one_nap' | 'no_naps' | 'custom') => {
    form.setValue('napOption', value);
    remove(); // Clear existing naps
    if (value === 'one_nap') {
      append({ startTime: '13:00', endTime: '15:00' });
    } else if (value === 'two_naps') {
      append({ startTime: '09:30', endTime: '10:30' });
      append({ startTime: '14:30', endTime: '15:30' });
    }
  };

  const onSubmit = (data: FormData) => {
    const { age, wakeUpTime, naps } = data;
    
    let totalNapMinutes = 0;
    let lastNapEnd = parse(wakeUpTime, 'HH:mm', new Date());

    naps.forEach(nap => {
        let startTime = parse(nap.startTime, 'HH:mm', new Date());
        let endTime = parse(nap.endTime, 'HH:mm', new Date());
        if (endTime < startTime) endTime = addMinutes(endTime, 24*60);
        totalNapMinutes += differenceInMinutes(endTime, startTime);
        if (endTime > lastNapEnd) {
            lastNapEnd = endTime;
        }
    });

    const finalWakeWindow = getWakeWindow(age);
    const idealBedtime = addMinutes(lastNapEnd, finalWakeWindow);
    
    // Calculate total sleep
    const bedtimeForTotal = idealBedtime;
    let wakeUpForTotal = parse(wakeUpTime, 'HH:mm', new Date());
    wakeUpForTotal = addMinutes(wakeUpForTotal, 24*60); // Next day's wakeup
    
    const nightSleepMinutes = differenceInMinutes(wakeUpForTotal, bedtimeForTotal);
    const totalSleepMinutes = nightSleepMinutes + totalNapMinutes;
    const totalSleepFormatted = formatDuration(totalSleepMinutes);

    // Generate recommendation
    let recommendation = "";
    const totalSleepNeeds = {min: 11*60, max: 14*60}; // 11-14 hours
    if (totalSleepMinutes < totalSleepNeeds.min) {
        recommendation += `Your toddler's total sleep of ${totalSleepFormatted} is below the recommended 11-14 hours. Consider an earlier bedtime or ensuring naps are restorative. `;
    } else if (totalSleepMinutes > totalSleepNeeds.max) {
        recommendation += `Your toddler's total sleep of ${totalSleepFormatted} is above the recommended 11-14 hours. If they are happy and developing well, this may be normal for them. `;
    } else {
        recommendation += `Your toddler's total sleep of ${totalSleepFormatted} is within the healthy range of 11-14 hours. Great job! `;
    }

    const lastWakeWindow = differenceInMinutes(idealBedtime, lastNapEnd);
    if(naps.length > 0 && lastWakeWindow < finalWakeWindow - 30) {
        recommendation += "The suggested bedtime is based on a shorter final wake window than is typical, which might be necessary due to short naps. Watch for sleepy cues.";
    }
    
    const idealBedtimeFormatted = format(idealBedtime, 'hh:mm a');

    setResult({
        totalSleep: totalSleepFormatted,
        idealBedtime: idealBedtimeFormatted,
        recommendation,
    });
  };
  
  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Your Toddler's Sleep Details</CardTitle>
              <CardDescription>Provide your toddler's schedule to calculate their sleep needs and ideal bedtime.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Toddler's Age (in months)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 24" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="wakeUpTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Morning Wake-Up Time</FormLabel>
                          <FormControl>
                            <Input type="time" {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                 <FormField
                    control={form.control}
                    name="napOption"
                    render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormLabel>How many naps does your toddler take?</FormLabel>
                        <FormControl>
                        <RadioGroup
                            onValueChange={(value: "two_naps" | "one_nap" | "no_naps" | 'custom') => handleNapOptionChange(value)}
                            value={field.value}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                        >
                            <FormItem className="flex items-center p-4 border rounded-md space-x-3 space-y-0 has-[:checked]:border-primary flex-1">
                                <FormControl><RadioGroupItem value="two_naps" /></FormControl>
                                <FormLabel className="font-normal">Two Naps</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center p-4 border rounded-md space-x-3 space-y-0 has-[:checked]:border-primary flex-1">
                                <FormControl><RadioGroupItem value="one_nap" /></FormControl>
                                <FormLabel className="font-normal">One Nap</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center p-4 border rounded-md space-x-3 space-y-0 has-[:checked]:border-primary flex-1">
                                <FormControl><RadioGroupItem value="no_naps" /></FormControl>
                                <FormLabel className="font-normal">No Naps</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center p-4 border rounded-md space-x-3 space-y-0 has-[:checked]:border-primary flex-1">
                                <FormControl><RadioGroupItem value="custom" /></FormControl>
                                <FormLabel className="font-normal">Custom</FormLabel>
                            </FormItem>
                        </RadioGroup>
                        </FormControl>
                    </FormItem>
                    )}
                />

                {(napOption !== 'no_naps') && (
                    <div>
                        <Separator className="my-4" />
                        <FormLabel>Nap Times</FormLabel>
                        <div className="space-y-4 mt-2">
                        {fields.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-2 p-2 border rounded-lg">
                                <span className="text-sm font-medium">Nap {index + 1}:</span>
                                <FormField
                                    control={form.control}
                                    name={`naps.${index}.startTime`}
                                    render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormControl><Input type="time" {...field} /></FormControl>
                                        </FormItem>
                                    )}
                                />
                                <span className="text-sm">-</span>
                                 <FormField
                                    control={form.control}
                                    name={`naps.${index}.endTime`}
                                    render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormControl><Input type="time" {...field} /></FormControl>
                                        </FormItem>
                                    )}
                                />
                                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                    <Trash className="w-4 h-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                         <FormMessage>
                            {form.formState.errors.naps?.root?.message}
                        </FormMessage>
                         {napOption === 'custom' && (
                            <Button type="button" variant="outline" size="sm" onClick={() => append({ startTime: '12:00', endTime: '13:00' })}>
                                <Plus className="w-4 h-4 mr-2" />
                                Add a Nap
                            </Button>
                        )}
                        </div>
                    </div>
                )}
            </CardContent>
          </Card>
          
           <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Clock className="w-5 h-5 mr-2" />
              Calculate Toddler Schedule
            </Button>
          </div>
        </form>
      </Form>
      
      {result && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>Your Toddler's Sleep Analysis</CardTitle>
            <CardDescription>
                Based on the schedule provided, here's an analysis of your toddler's sleep.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-4 rounded-lg bg-accent">
                    <p className="text-sm text-muted-foreground">Suggested Bedtime</p>
                    <p className="text-4xl font-bold text-primary">{result.idealBedtime}</p>
                </div>
                 <div className="p-4 rounded-lg bg-accent">
                    <p className="text-sm text-muted-foreground">Calculated Total Sleep</p>
                    <p className="text-4xl font-bold text-primary">{result.totalSleep}</p>
                </div>
             </div>
             <div className="p-4 text-left border-l-4 rounded-md bg-muted/50 border-primary">
                <p className="text-sm text-foreground">{result.recommendation}</p>
             </div>
             <p className="pt-4 text-xs text-center text-muted-foreground">
                This is a guide. Toddlers' needs can vary. Always watch for sleepy cues like yawning, eye-rubbing, or fussiness.
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
