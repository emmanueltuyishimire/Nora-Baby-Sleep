'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { BrainCircuit, LoaderCircle, Sparkles } from 'lucide-react';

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
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { analyzeProductivity } from '@/app/actions';

const avgSleepHoursOptions = ["< 5 hours", "5-6 hours", "6-7 hours", "7-8 hours", "8+ hours"] as const;
const consistencyOptions = ["Very Consistent", "Mostly Consistent", "Inconsistent / Social Jetlag"] as const;

const formSchema = z.object({
  avgSleepHours: z.enum(avgSleepHoursOptions),
  consistency: z.enum(consistencyOptions),
  productivityIssues: z.string().min(10, "Please describe your issues in at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

export function SleepProductivityLossCalculator() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      avgSleepHours: "6-7 hours",
      consistency: "Mostly Consistent",
      productivityIssues: "I have trouble focusing in afternoon meetings and my creative ideas have dried up.",
    },
  });

  const onSubmit = (data: FormData) => {
    setAnalysis(null);
    startTransition(async () => {
      const result = await analyzeProductivity(data);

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
              <CardTitle>Assess Your Productivity</CardTitle>
              <CardDescription>Enter your sleep habits and work challenges to generate an AI-powered analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                 <FormField
                    control={form.control}
                    name="avgSleepHours"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Average Hours Slept Per Night</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{avgSleepHoursOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="consistency"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Sleep Schedule Consistency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>{consistencyOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                        </Select>
                        </FormItem>
                    )}
                />
              </div>
              <FormField
                control={form.control}
                name="productivityIssues"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe Your Productivity Issues</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., I have brain fog, lack focus, can't make decisions, feel uncreative..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                  Analyze My Productivity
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
                <CardTitle>AI-Powered Productivity Analysis</CardTitle>
                <CardDescription>Based on your inputs, here's how sleep may be affecting your work.</CardDescription>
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
