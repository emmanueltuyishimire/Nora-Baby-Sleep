'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format, addDays, parse } from 'date-fns';
import { Plane, Sun, Moon, Lightbulb, Coffee, ArrowRight } from 'lucide-react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const timezones = Array.from({ length: 25 }, (_, i) => i - 12).map(String);

const formSchema = z.object({
  travelDirection: z.enum(['east', 'west']),
  timezonesCrossed: z.coerce.number().min(1, "Must cross at least 1 timezone.").max(12, "Max 12 timezones."),
  departureDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  departureTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time"),
  chronotype: z.enum(['lark', 'hummingbird', 'owl']),
});

type FormData = z.infer<typeof formSchema>;

interface AdjustmentStep {
  day: string;
  advice: { icon: React.ReactNode, text: string }[];
}

export function JetLagRecoveryCalculator() {
  const [adjustmentPlan, setAdjustmentPlan] = useState<AdjustmentStep[]>([]);
  const [totalDays, setTotalDays] = useState(0);
  
  const today = format(new Date(), 'yyyy-MM-dd');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      travelDirection: 'east',
      timezonesCrossed: 6,
      departureDate: today,
      departureTime: '22:00',
      chronotype: 'hummingbird',
    },
  });

  const onSubmit = (data: FormData) => {
    const { travelDirection, timezonesCrossed, chronotype, departureDate } = data;
    
    let baseDays = timezonesCrossed;
    if (travelDirection === 'west') {
      baseDays = Math.ceil(timezonesCrossed / 1.5);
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
            dayAdvice.advice.push({ icon: <Sun className="text-amber-500" />, text: "Seek bright morning light upon waking. Avoid afternoon light." });
             dayAdvice.advice.push({ icon: <Moon />, text: `Shift your bedtime 1 hour earlier than last night.` });
            if (i < 2) dayAdvice.advice.push({ icon: <Coffee />, text: "Use caffeine in the morning only. Avoid it after noon." });
        } else { // West
            dayAdvice.advice.push({ icon: <Sun className="text-amber-500" />, text: "Avoid morning light for the first few hours. Seek bright light in the afternoon/early evening." });
             dayAdvice.advice.push({ icon: <Moon />, text: `Shift your bedtime 1-1.5 hours later than last night.` });
            if (i < 2) dayAdvice.advice.push({ icon: <Coffee />, text: "If needed, use a small amount of caffeine in the late afternoon to stay awake until your new bedtime." });
        }
        
        if(i === 0) {
            dayAdvice.advice.push({ icon: <Lightbulb />, text: "On arrival day, try to stay awake until a reasonable local bedtime (e.g., 9 PM)." });
        }
        if (i === Math.floor(recoveryDays / 2)) {
             dayAdvice.advice.push({ icon: <Lightbulb />, text: "You're halfway there! Your body is starting to adjust. Stick with the plan." });
        }
        
        plan.push(dayAdvice);
    }
    
    setAdjustmentPlan(plan);
  };
  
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
                        name="travelDirection"
                        render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Travel Direction</FormLabel>
                            <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex gap-4"
                            >
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="east" /></FormControl>
                                <FormLabel className="font-normal">Eastward (e.g., USA to Europe)</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl><RadioGroupItem value="west" /></FormControl>
                                <FormLabel className="font-normal">Westward (e.g., Europe to USA)</FormLabel>
                                </FormItem>
                            </RadioGroup>
                            </FormControl>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="timezonesCrossed"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Timezones Crossed</FormLabel>
                            <Select onValueChange={(v) => field.onChange(parseInt(v))} defaultValue={String(field.value)}>
                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                <SelectContent>{Array.from({ length: 12 }, (_, i) => i + 1).map(tz => <SelectItem key={tz} value={String(tz)}>{tz} timezones</SelectItem>)}</SelectContent>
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
