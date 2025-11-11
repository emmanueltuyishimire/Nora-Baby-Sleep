'use client';

import { useState, useTransition, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format, addDays, parse } from 'date-fns';
import { Plane, Sun, Moon, Lightbulb, Coffee, ArrowRight, LoaderCircle, Sparkles } from 'lucide-react';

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
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const timezones = Array.from({ length: 25 }, (_, i) => i - 12).map(tz => `UTC${tz >= 0 ? '+' : ''}${tz}`);

const formSchema = z.object({
  departureTimezone: z.string(),
  arrivalTimezone: z.string(),
  departureDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  departureTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
  chronotype: z.enum(['lark', 'hummingbird', 'owl']),
}).refine(data => data.departureTimezone !== data.arrivalTimezone, {
    message: "Departure and arrival timezones cannot be the same.",
    path: ["arrivalTimezone"],
});

type FormData = z.infer<typeof formSchema>;

interface AdjustmentStep {
  day: string;
  advice: { icon: React.ReactNode, text: string }[];
}

export function JetLagRecoveryCalculator() {
  const [adjustmentPlan, setAdjustmentPlan] = useState<AdjustmentStep[]>([]);
  const [totalDays, setTotalDays] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const today = format(new Date(), 'yyyy-MM-dd');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      departureTimezone: 'UTC-5', // e.g., New York (EST)
      arrivalTimezone: 'UTC+1', // e.g., Paris
      departureDate: '',
      departureTime: '22:00',
      chronotype: 'hummingbird',
    },
  });

  useEffect(() => {
    if (isClient) {
      form.setValue('departureDate', today);
    }
  }, [isClient, form, today]);

  const onSubmit = (data: FormData) => {
    setAdjustmentPlan([]);
    const { departureTimezone, arrivalTimezone, chronotype, departureDate } = data;
    
    const departureOffset = parseInt(departureTimezone.replace('UTC', ''));
    const arrivalOffset = parseInt(arrivalTimezone.replace('UTC', ''));

    let timezonesCrossed = arrivalOffset - departureOffset;
    if (timezonesCrossed > 12) timezonesCrossed -= 24;
    if (timezonesCrossed < -12) timezonesCrossed += 24;

    const travelDirection = timezonesCrossed > 0 ? 'east' : 'west';
    const absTimezonesCrossed = Math.abs(timezonesCrossed);

    let baseDays = absTimezonesCrossed;
    if (travelDirection === 'west') {
      baseDays = Math.ceil(absTimezonesCrossed / 1.5);
    }

    if (chronotype === 'lark' && travelDirection === 'east') baseDays -=1;
    if (chronotype === 'owl' && travelDirection === 'west') baseDays -=1;
    if (chronotype === 'lark' && travelDirection === 'west') baseDays +=1;
    if (chronotype === 'owl' && travelDirection === 'east') baseDays +=1;
    
    const recoveryDays = Math.max(1, Math.round(baseDays));
    setTotalDays(recoveryDays);

    const plan: AdjustmentStep[] = [];
    const depDate = parse(departureDate, 'yyyy-MM-dd', new Date());

    for(let i=0; i < recoveryDays; i++) {
        const dayDate = addDays(depDate, i + 1);
        const dayAdvice: AdjustmentStep = {
            day: `Day ${i + 1} (${format(dayDate, 'MMM d')})`,
            advice: []
        };
        
        if (travelDirection === 'east') {
            dayAdvice.advice.push({ icon: <Sun className="text-amber-500" />, text: "Seek bright morning light upon waking. This helps advance your body clock. Avoid sunglasses for the first few hours of the day." });
             dayAdvice.advice.push({ icon: <Moon />, text: `Try to go to bed 1 hour earlier than you did last night. Keep the room as dark as possible.` });
            if (i < 2) dayAdvice.advice.push({ icon: <Coffee />, text: "Use caffeine in the morning only to boost alertness. Avoid it after 12 PM." });
        } else { // West
            dayAdvice.advice.push({ icon: <Sun className="text-amber-500" />, text: "Avoid bright light for the first few hours after waking (wear sunglasses if outside). Seek bright light in the late afternoon and early evening to delay your body clock." });
             dayAdvice.advice.push({ icon: <Moon />, text: `Try to stay awake until a reasonable local bedtime (e.g., 10 PM), pushing it 1-1.5 hours later each night.` });
            if (i < 2) dayAdvice.advice.push({ icon: <Coffee />, text: "If needed, use a small amount of caffeine around 3-4 PM to help you push through to your new, later bedtime." });
        }
        
        if(i === 0) {
            dayAdvice.advice.push({ icon: <Lightbulb />, text: "On arrival day, immediately adopt the local meal schedule. Eat a light meal at the next local mealtime." });
        }
        if (i === Math.floor(recoveryDays / 2)) {
             dayAdvice.advice.push({ icon: <Lightbulb />, text: "You're halfway there! Your body is starting to adjust. Consistency is key now." });
        }
        
        plan.push(dayAdvice);
    }
    
    setAdjustmentPlan(plan);
  };
  
  if (!isClient) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Plan Your Jet Lag Recovery</CardTitle>
                <CardDescription>Enter your travel details to generate a personalized adjustment plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <div className="flex justify-center">
                    <Skeleton className="h-11 w-48" />
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Plan Your Jet Lag Recovery</CardTitle>
              <CardDescription>Enter your travel details to generate a personalized adjustment plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField
                        control={form.control}
                        name="departureTimezone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Departure Timezone</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                <SelectContent>{timezones.map(tz => <SelectItem key={tz} value={tz}>{tz}</SelectItem>)}</SelectContent>
                            </Select>
                             <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="arrivalTimezone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Arrival Timezone</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                <SelectContent>{timezones.map(tz => <SelectItem key={tz} value={tz}>{tz}</SelectItem>)}</SelectContent>
                            </Select>
                             <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField
                        control={form.control}
                        name="departureDate"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Departure Date</FormLabel>
                            <FormControl>
                                <Input type="date" {...field} />
                            </FormControl>
                             <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="departureTime"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Departure Time</FormLabel>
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
                    name="chronotype"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Natural Sleep Preference (Chronotype)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="lark">Morning Lark (early to bed, early to rise)</SelectItem>
                                <SelectItem value="hummingbird">Hummingbird (average schedule)</SelectItem>
                                <SelectItem value="owl">Night Owl (late to bed, late to rise)</SelectItem>
                            </SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg">
              <ArrowRight className="w-5 h-5 mr-2" />
              Generate Adjustment Plan
            </Button>
          </div>
        </form>
      </Form>
      
      {adjustmentPlan.length > 0 && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <div className="flex items-center justify-center gap-3 text-2xl">
                <Plane className="w-6 h-6" />
                <CardTitle>Your {totalDays}-Day Recovery Plan</CardTitle>
            </div>
            <CardDescription className="text-center">Follow this daily guide to shift your body clock and minimize jet lag.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {adjustmentPlan.map((step) => (
                <div key={step.day} className="p-4 border rounded-lg">
                    <h4 className="font-bold text-center border-b pb-2 mb-3">{step.day}</h4>
                    <ul className="space-y-3">
                        {step.advice.map((adv, idx) => (
                             <li key={idx} className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-8 h-8 mt-1 rounded-full bg-primary/10 shrink-0">
                                    {adv.icon}
                                </span>
                                <span className="text-sm">{adv.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
             <p className="pt-4 text-xs text-center text-muted-foreground">
                This is a general guide. Listen to your body and be flexible. Stay hydrated and eat light meals.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
