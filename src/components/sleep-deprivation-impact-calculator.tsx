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
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getDeprivationImpact } from '@/app/actions';

const deprivationDurationOptions = [
    "1 day",
    "2-3 days",
    "4-6 days",
    "More than a week",
] as const;

const formSchema = z.object({
  sleepDebt: z.coerce.number().min(0.5, "Sleep debt must be at least 0.5 hours.").max(100),
  deprivationDuration: z.enum(deprivationDurationOptions),
  symptoms: z.string().min(10, "Please describe your symptoms in at least 10 characters."),
});

type FormData = z.infer<typeof formSchema>;

export function SleepDeprivationImpactCalculator() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sleepDebt: 8,
      deprivationDuration: "2-3 days",
      symptoms: "I'm having trouble focusing at work and feel more irritable than usual.",
    },
  });

  const onSubmit = (data: FormData) => {
    setAnalysis(null);
    startTransition(async () => {
      const result = await getDeprivationImpact(data);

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
              <CardTitle>Assess Your Sleep Deprivation</CardTitle>
              <CardDescription>Enter your estimated sleep debt and symptoms to generate an AI-powered analysis.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="sleepDebt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estimated Sleep Debt (hours)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.5" placeholder="e.g., 8" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="deprivationDuration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration of Poor Sleep</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{deprivationDurationOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Describe Your Primary Symptoms</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., brain fog, poor memory, easily stressed, low energy..." {...field} />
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
                  Analyze My Symptoms
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      {(isPending || analysis) && (
        <Card className="animate-in fade-in-0 duration-500">
          <CardHeader>
            <div className="flex items-center gap-3">
              <BrainCircuit className="w-6 h-6 text-primary" />
              <div>
                <CardTitle>AI-Powered Impact Analysis</CardTitle>
                <CardDescription>Based on your inputs, here is a breakdown of how sleep loss may be affecting you.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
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
