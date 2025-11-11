'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Clock, HelpCircle, LoaderCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import { getSleepTips } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { SleepChart } from './sleep-chart';
import { SleepTips } from './sleep-tips';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const sleepFormSchema = z.object({
  targetSleep: z.number().min(4).max(12),
  schedule: z.array(z.object({
    sleepTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
    wakeTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  })).length(7),
  sleepHabits: z.string().min(10, { message: 'Please describe your sleep habits in at least 10 characters.' }).optional().or(z.literal('')),
});

type SleepFormData = z.infer<typeof sleepFormSchema>;
type ChartData = { day: string; slept: number; target: number };

export function SleepCalculator() {
  const [sleepDebt, setSleepDebt] = useState<number | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [tips, setTips] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<SleepFormData>({
    resolver: zodResolver(sleepFormSchema),
    defaultValues: {
      targetSleep: 8,
      schedule: daysOfWeek.map(() => ({ sleepTime: '23:00', wakeTime: '07:00' })),
      sleepHabits: '',
    },
  });

  const calculateSleepDuration = (sleepTime: string, wakeTime: string) => {
    const [sleepH, sleepM] = sleepTime.split(':').map(Number);
    const [wakeH, wakeM] = wakeTime.split(':').map(Number);

    const sleepDate = new Date();
    sleepDate.setHours(sleepH, sleepM, 0, 0);
    
    const wakeDate = new Date();
    wakeDate.setHours(wakeH, wakeM, 0, 0);

    if (wakeDate <= sleepDate) {
      wakeDate.setDate(wakeDate.getDate() + 1);
    }
    
    return (wakeDate.getTime() - sleepDate.getTime()) / (1000 * 60 * 60);
  };

  const onSubmit = (data: SleepFormData) => {
    const weeklyData = data.schedule.map((day, i) => {
      const slept = calculateSleepDuration(day.sleepTime, day.wakeTime);
      return {
        day: daysOfWeek[i].substring(0, 3),
        slept: parseFloat(slept.toFixed(2)),
        target: data.targetSleep,
      };
    });

    const totalSlept = weeklyData.reduce((acc, day) => acc + day.slept, 0);
    const totalTarget = data.targetSleep * 7;
    const debt = totalTarget - totalSlept;

    setSleepDebt(parseFloat(debt.toFixed(2)));
    setChartData(weeklyData);
    setTips([]); // Reset tips on new calculation
  };

  const handleGetTips = () => {
    const { sleepHabits } = form.getValues();
    if (!sleepHabits || sleepHabits.length < 10) {
      form.setError('sleepHabits', { message: 'Please describe your sleep habits in at least 10 characters to get personalized tips.' });
      return;
    }
    if (sleepDebt === null) return;
    
    startTransition(async () => {
      const result = await getSleepTips({
        sleepDebt,
        sleepHabits,
      });

      if (result.success && result.data) {
        setTips(result.data.tips);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };
  
  const targetSleepValue = form.watch('targetSleep');

  return (
    <TooltipProvider>
      <div className="space-y-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Your Weekly Sleep</CardTitle>
                <CardDescription>Enter your target sleep and daily schedule to calculate your sleep debt.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="targetSleep"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                         <FormLabel>Daily Sleep Target</FormLabel>
                         <span className="text-lg font-bold text-primary">{targetSleepValue} hours</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={4}
                          max={12}
                          step={0.5}
                          onValueChange={(value) => field.onChange(value[0])}
                          value={[field.value]}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Separator />

                <div className="space-y-2">
                  <FormLabel>Daily Schedule</FormLabel>
                  <FormDescription>Enter your typical bed time and wake up time for each day.</FormDescription>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
                  {daysOfWeek.map((day, index) => (
                    <div key={day} className="p-4 border rounded-lg">
                      <p className="mb-2 font-medium text-center">{day}</p>
                      <div className="space-y-2">
                        <FormField
                          control={form.control}
                          name={`schedule.${index}.sleepTime`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs">Bed Time</FormLabel>
                              <FormControl>
                                <Input type="time" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                         <FormField
                          control={form.control}
                          name={`schedule.${index}.wakeTime`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs">Wake Time</FormLabel>
                              <FormControl>
                                <Input type="time" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                 <FormField
                  control={form.control}
                  name="sleepHabits"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        Describe Your Sleep Habits
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="w-4 h-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">Provide details about your pre-sleep routine, sleep environment, or any issues you face. This helps the AI give you better tips.</p>
                          </TooltipContent>
                        </Tooltip>
                      </FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., I use my phone in bed, drink coffee in the evening, my room is noisy..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button type="submit" size="lg">
                <Clock className="w-5 h-5 mr-2" />
                Calculate Sleep Debt
              </Button>
            </div>
          </form>
        </Form>
        
        {sleepDebt !== null && (
          <Card className="text-center animate-in fade-in-0 duration-500">
            <CardHeader>
              <CardTitle className="text-2xl">Your Weekly Sleep Debt Is</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-6xl font-bold ${sleepDebt > 0 ? 'text-destructive' : 'text-green-600'}`}>
                {Math.abs(sleepDebt)} hours
              </p>
              <p className="mt-2 text-muted-foreground">
                {sleepDebt > 0 ? "You're missing out on sleep." : "You've had a surplus of sleep this week!"}
              </p>
            </CardContent>
          </Card>
        )}

        {chartData.length > 0 && (
           <div className="animate-in fade-in-0 duration-500">
             <SleepChart data={chartData} />
           </div>
        )}
        
        {sleepDebt !== null && (
          <div className="flex flex-col items-center gap-4 animate-in fade-in-0 duration-500">
            <Button onClick={handleGetTips} disabled={isPending} size="lg" variant="outline">
              {isPending ? (
                <>
                  <LoaderCircle className="w-5 h-5 mr-2 animate-spin" />
                  Generating...
                </>
              ) : "Get Personalized Tips"}
            </Button>
            
            {(tips.length > 0 || isPending) && <SleepTips tips={tips} isLoading={isPending} />}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
