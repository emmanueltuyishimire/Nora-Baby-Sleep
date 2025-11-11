'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { differenceInMinutes, format } from 'date-fns';
import { ClipboardList, Plus, Trash, Clock, RotateCcw } from 'lucide-react';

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

const sleepPeriodSchema = z.object({
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
});

const formSchema = z.object({
  sleepPeriods: z.array(sleepPeriodSchema),
}).refine(data => {
    for(let i = 0; i < data.sleepPeriods.length; i++) {
        const start = new Date(`1970-01-01T${data.sleepPeriods[i].startTime}`);
        const end = new Date(`1970-01-01T${data.sleepPeriods[i].endTime}`);
        if(end < start) { // handles overnight case implicitly in calculation, but good for validation
            // no validation error needed for overnight, just for logic check
        }
    }
    return true;
}, {});

type FormData = z.infer<typeof formSchema>;

const formatDuration = (minutes: number) => {
    if (isNaN(minutes) || minutes < 0) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}m`;
};

export function NewbornSleepTracker() {
  const [totalSleep, setTotalSleep] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sleepPeriods: [{ startTime: '09:00', endTime: '11:00' }],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: "sleepPeriods"
  });

  const calculateTotal = () => {
    const periods = form.getValues().sleepPeriods;
    let totalMinutes = 0;
    periods.forEach(period => {
      if (period.startTime && period.endTime) {
        let start = new Date(`1970-01-01T${period.startTime}:00`);
        let end = new Date(`1970-01-01T${period.endTime}:00`);

        if (end < start) {
          end.setDate(end.getDate() + 1);
        }
        totalMinutes += differenceInMinutes(end, start);
      }
    });
    setTotalSleep(totalMinutes);
  };
  
  const handleReset = () => {
    replace([{ startTime: '09:00', endTime: '11:00' }]);
    setTotalSleep(0);
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onChange={calculateTotal} className="space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Log Newborn Sleep</CardTitle>
                    <CardDescription>Add each sleep period to calculate the 24-hour total.</CardDescription>
                </div>
                <Button variant="ghost" size="icon" type="button" onClick={handleReset}>
                    <RotateCcw className="w-5 h-5 text-muted-foreground" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {fields.map((item, index) => (
                <div key={item.id} className="flex items-end gap-2 p-2 border rounded-lg">
                  <span className="pr-2 text-sm font-medium text-muted-foreground">Sleep {index + 1}</span>
                  <FormField
                    control={form.control}
                    name={`sleepPeriods.${index}.startTime`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="text-xs">Start Time</FormLabel>
                        <FormControl><Input type="time" {...field} onChange={(e) => {field.onChange(e); calculateTotal()}} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <span className="pb-2 text-sm">-</span>
                  <FormField
                    control={form.control}
                    name={`sleepPeriods.${index}.endTime`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="text-xs">End Time</FormLabel>
                        <FormControl><Input type="time" {...field} onChange={(e) => {field.onChange(e); calculateTotal()}} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                    <Trash className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              ))}
               <FormMessage>
                 {form.formState.errors.sleepPeriods?.root?.message}
               </FormMessage>
              <Button
                type="button"
                variant="outline"
                onClick={() => append({ startTime: '12:00', endTime: '13:00' })}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sleep Period
              </Button>
            </CardContent>
          </Card>
        </form>
      </Form>
      
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <Clock className="w-6 h-6" />
                Total Sleep in 24 Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-6xl font-bold text-primary">
              {formatDuration(totalSleep)}
            </p>
            <p className="mt-2 text-muted-foreground">
              Recommended for newborns: 14-17 hours
            </p>
          </CardContent>
        </Card>
    </div>
  );
}
