'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { addMinutes, format } from 'date-fns';
import { Activity, Baby, Bed, Calendar, Milk } from 'lucide-react';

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

interface ScheduleEvent {
  time: string;
  title: string;
  description?: string;
  icon: React.ReactNode;
}

const scheduleData = [
  { ageMonths: 2, wakeWindows: [60, 75, 75, 90, 90], napLengths: [60, 90, 60, 30], feeds: 6 }, // 0-2 months
  { ageMonths: 3, wakeWindows: [75, 90, 105, 105, 120], napLengths: [90, 90, 45], feeds: 5 }, // 2-3 months
  { ageMonths: 5, wakeWindows: [120, 135, 135, 150], napLengths: [90, 90, 30], feeds: 5 }, // 4-6 months
  { ageMonths: 8, wakeWindows: [150, 180, 210], napLengths: [75, 75], feeds: 4 }, // 7-10 months
  { ageMonths: 13, wakeWindows: [210, 240, 270], napLengths: [45, 90], feeds: 3 }, // 11-14 months (2-1 nap transition)
  { ageMonths: 18, wakeWindows: [300, 360], napLengths: [120], feeds: 3 }, // 15+ months
];

const getScheduleData = (age: number, unit: AgeUnit) => {
  const ageInMonths = unit === 'weeks' ? age / 4.345 : age;
  if (ageInMonths <= 2) return scheduleData[0];
  if (ageInMonths <= 4) return scheduleData[1];
  if (ageInMonths <= 6) return scheduleData[2];
  if (ageInMonths <= 10) return scheduleData[3];
  if (ageInMonths <= 14) return scheduleData[4];
  return scheduleData[5];
};

const ICONS = {
    "Wake": <Baby className="w-5 h-5 text-primary" />,
    "Feed": <Milk className="w-5 h-5 text-primary" />,
    "Nap": <Bed className="w-5 h-5 text-primary" />,
    "Play": <Activity className="w-5 h-5 text-primary" />,
    "Bedtime": <Bed className="w-5 h-5 text-primary" />,
}

export function BabySleepScheduleCalculator() {
  const [schedule, setSchedule] = useState<ScheduleEvent[]>([]);
  const [ageUnit, setAgeUnit] = useState<AgeUnit>('months');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageUnit: 'months',
      age: 3,
      wakeUpTime: '07:00',
    },
  });

  const onSubmit = (data: FormData) => {
    const [hours, minutes] = data.wakeUpTime.split(':').map(Number);
    let currentTime = new Date();
    currentTime.setHours(hours, minutes, 0, 0);

    const dataForAge = getScheduleData(data.age, data.ageUnit);
    const newSchedule: ScheduleEvent[] = [];

    // Initial Wake Up & Feed
    newSchedule.push({ time: format(currentTime, 'hh:mm a'), title: "Wake & Feed", icon: ICONS.Wake });

    let feedCounter = 1;

    for (let i = 0; i < dataForAge.wakeWindows.length -1; i++) {
        const wakeWindowMins = dataForAge.wakeWindows[i];
        
        // Nap time
        const napStart = addMinutes(currentTime, wakeWindowMins);
        newSchedule.push({ time: format(napStart, 'hh:mm a'), title: `Nap ${i + 1}`, icon: ICONS.Nap });

        // Nap end
        const napLengthMins = dataForAge.napLengths[i];
        const napEnd = addMinutes(napStart, napLengthMins);
        currentTime = napEnd;

        // Post-nap feed
        if (feedCounter < dataForAge.feeds) {
            newSchedule.push({ time: format(napEnd, 'hh:mm a'), title: "Wake & Feed", icon: ICONS.Feed });
            feedCounter++;
        } else {
             newSchedule.push({ time: format(napEnd, 'hh:mm a'), title: "Wake Up", icon: ICONS.Wake });
        }
    }
    
    // Bedtime
    const finalWakeWindow = dataForAge.wakeWindows[dataForAge.wakeWindows.length - 1];
    const bedtime = addMinutes(currentTime, finalWakeWindow);
    newSchedule.push({ time: format(bedtime, 'hh:mm a'), title: "Bedtime", icon: ICONS.Bedtime });
    
    // Sort schedule by time
    newSchedule.sort((a,b) => {
        const timeA = new Date(`1970/01/01 ${a.time}`);
        const timeB = new Date(`1970/01/01 ${b.time}`);
        if (timeA.getHours() > 12 && timeB.getHours() < 12) return -1;
        if (timeB.getHours() > 12 && timeA.getHours() < 12) return 1;
        return timeA.getTime() - timeB.getTime();
    })


    setSchedule(newSchedule);
  };
  
  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Build Your Baby's Daily Schedule</CardTitle>
              <CardDescription>Enter your baby's age and wake-up time to generate a sample routine.</CardDescription>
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
              <Calendar className="w-5 h-5 mr-2" />
              Generate Daily Schedule
            </Button>
          </div>
        </form>
      </Form>
      
      {schedule.length > 0 && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle>Your Sample Daily Schedule</CardTitle>
            <CardDescription>
                Use this "eat-play-sleep" timeline as a guide for your day. Remember to always follow your baby's cues.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {schedule.map((event, index) => (
              <div key={index} className="flex items-center gap-4 p-3 border-b last:border-b-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent">
                    {event.icon}
                </div>
                <div>
                    <p className="font-bold">{event.time}</p>
                    <p className="text-muted-foreground">{event.title}</p>
                </div>
              </div>
            ))}
             <p className="pt-4 text-xs text-center text-muted-foreground">
                This schedule is a sample based on averages. Flexibility is key!
            </p>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
