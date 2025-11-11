'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { differenceInMinutes } from 'date-fns';
import { Timer, User, LoaderCircle, Lightbulb, Sparkles } from 'lucide-react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { analyzeLatency } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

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

const caffeineOptions = [
    "None",
    "1-2 hours before bed",
    "2-4 hours before bed",
    "More than 4 hours before bed"
] as const;

const screenTimeOptions = [
    "None in the hour before bed",
    "15-30 minutes",
    "30-60 minutes",
    "More than 60 minutes"
] as const;

const lightLevelOptions = ["Dark", "Dim", "Light"] as const;
const stressLevelOptions = ["Low", "Moderate", "High"] as const;


const sleepLatencySchema = z.object({
  ageGroup: z.enum(ageGroups),
  bedTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  asleepTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  caffeine: z.enum(caffeineOptions),
  screenTime: z.enum(screenTimeOptions),
  lightLevel: z.enum(lightLevelOptions),
  stressLevel: z.enum(stressLevelOptions),
});

type SleepLatencyFormData = z.infer<typeof sleepLatencySchema>;

export function SleepLatencyCalculator() {
  const [latency, setLatency] = useState<number | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<SleepLatencyFormData>({
    resolver: zodResolver(sleepLatencySchema),
    defaultValues: {
      ageGroup: 'Adults (26–64 years)',
      bedTime: '22:30',
      asleepTime: '22:45',
      caffeine: 'None',
      screenTime: 'None in the hour before bed',
      lightLevel: 'Dark',
      stressLevel: 'Low',
    },
  });

  const onSubmit = (data: SleepLatencyFormData) => {
    const [bedH, bedM] = data.bedTime.split(':').map(Number);
    const [asleepH, asleepM] = data.asleepTime.split(':').map(Number);

    const bedDate = new Date();
    bedDate.setHours(bedH, bedM, 0, 0);
    
    const asleepDate = new Date();
    asleepDate.setHours(asleepH, asleepM, 0, 0);

    if (asleepDate < bedDate) {
      asleepDate.setDate(asleepDate.getDate() + 1);
    }
    
    const latencyInMinutes = differenceInMinutes(asleepDate, bedDate);
    setLatency(latencyInMinutes);
    setAnalysis(null);

    startTransition(async () => {
      const result = await analyzeLatency({
        latency: latencyInMinutes,
        ageGroup: data.ageGroup,
        caffeine: data.caffeine,
        screenTime: data.screenTime,
        lightLevel: data.lightLevel,
        stressLevel: data.stressLevel,
      });

      if (result.success && result.data) {
        setAnalysis(result.data.analysis);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };
  
  const getLatencyInterpretation = (score: number | null) => {
    if (score === null) return null;
    if (score < 5) return { text: "Very Low Latency. This might indicate significant sleep debt.", color: "text-orange-500"};
    if (score <= 20) return { text: "Healthy Latency. You're falling asleep in a healthy amount of time.", color: "text-green-600"};
    if (score <= 40) return { text: "Slightly Elevated. It's taking you a bit longer than ideal to fall asleep.", color: "text-yellow-500"};
    return { text: "High Latency. This could be a sign of insomnia or poor sleep hygiene.", color: "text-destructive"};
  }
  
  const interpretation = getLatencyInterpretation(latency);


  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Measure and Analyze Your Sleep Latency</CardTitle>
              <CardDescription>Enter your sleep times and habits to get a personalized analysis.</CardDescription>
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
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="bedTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time You Went to Bed</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="asleepTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time You Fell Asleep</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                 <FormField
                    control={form.control}
                    name="caffeine"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Caffeine Consumption</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{caffeineOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="screenTime"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Screen Time Before Bed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{screenTimeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="lightLevel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Room Light Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{lightLevelOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="stressLevel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Stress Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{stressLevelOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg" disabled={isPending}>
                {isPending ? (
                    <>
                        <LoaderCircle className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing...
                    </>
                ) : (
                    <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Calculate & Analyze Sleep Latency
                    </>
                )}
            </Button>
          </div>
        </form>
      </Form>
      
      {latency !== null && interpretation && (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Your Sleep Latency Is</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-6xl font-bold ${interpretation.color}`}>
              {latency} minutes
            </p>
            <p className={`mt-2 font-semibold ${interpretation.color}`}>
              {interpretation.text}
            </p>
            <p className="pt-4 text-xs text-center text-muted-foreground">
              A healthy sleep latency for adults is typically 10-20 minutes.
            </p>
          </CardContent>
        </Card>
      )}

      {(isPending || analysis) && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-primary" />
              <div>
                <CardTitle>AI-Powered Latency Analysis</CardTitle>
                <CardDescription>Here's how your habits might be affecting the time it takes you to fall asleep.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isPending && !analysis ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: analysis || '' }} />
            )}
          </CardContent>
        </Card>
      )}

    </div>
  );
}
