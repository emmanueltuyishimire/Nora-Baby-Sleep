'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Smartphone, LoaderCircle, Sparkles, BrainCircuit } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { analyzeScreenTime } from '@/app/actions';

const totalScreenTimeOptions = ["< 2 hours", "2-4 hours", "4-6 hours", "6-8 hours", "8+ hours"] as const;
const lastHourScreenTimeOptions = ["None", "0-15 minutes", "15-30 minutes", "30-60 minutes", "More than 60 minutes"] as const;
const deviceTypeOptions = ["Phone/Tablet (held close)", "Laptop", "TV (across the room)"] as const;
const activityTypeOptions = ["Passive (watching video)", "Active (gaming, scrolling, working)"] as const;

const formSchema = z.object({
  totalScreenTime: z.enum(totalScreenTimeOptions),
  lastHourScreenTime: z.enum(lastHourScreenTimeOptions),
  deviceType: z.enum(deviceTypeOptions),
  activityType: z.enum(activityTypeOptions),
});

type FormData = z.infer<typeof formSchema>;

export function ScreenTimeImpactCalculator() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      totalScreenTime: "4-6 hours",
      lastHourScreenTime: "30-60 minutes",
      deviceType: "Phone/Tablet (held close)",
      activityType: "Active (gaming, scrolling, working)",
    },
  });

  const onSubmit = (data: FormData) => {
    setAnalysis(null);
    startTransition(async () => {
      const result = await analyzeScreenTime(data);

      if (result.success && result.data) {
        setAnalysis(result.data.analysis);
      } else {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: result.error,
        });
      }
    });
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Assess Your Screen Time Habits</CardTitle>
              <CardDescription>Enter your typical device usage to generate an AI-powered impact analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                 <FormField
                    control={form.control}
                    name="totalScreenTime"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Total Daily Screen Time</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{totalScreenTimeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="lastHourScreenTime"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Screen Time in Last Hour Before Bed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{lastHourScreenTimeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="deviceType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Primary Device Type Before Bed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{deviceTypeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="activityType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Primary Activity Before Bed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{activityTypeOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
              </div>
               <FormMessage />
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
                  Analyze My Screen Time
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      {(isPending || analysis) && (
        <Card className="animate-in fade-in-0 duration-500 border-primary/50 shadow-lg">
          <CardHeader className="bg-primary/5 rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/10">
                <BrainCircuit className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle>AI-Powered Impact Analysis</CardTitle>
                <CardDescription>Based on your habits, here is how screen time may be affecting your sleep.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            {isPending && !analysis ? (
              <div className="space-y-4">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-5 w-1/3 mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: analysis || '' }} />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
