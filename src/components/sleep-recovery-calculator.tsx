'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { TrendingUp, Clock } from 'lucide-react';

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

type Unit = 'hours' | 'minutes';

const recoverySchema = z.object({
  debtAmount: z.coerce.number().min(0.1, "Debt must be positive."),
  debtUnit: z.enum(['hours', 'minutes']),
  extraAmount: z.coerce.number().min(1, "Extra sleep must be at least 1 minute."),
  extraUnit: z.enum(['hours', 'minutes']),
});

type RecoveryFormData = z.infer<typeof recoverySchema>;

export function SleepRecoveryCalculator() {
  const [recoveryDays, setRecoveryDays] = useState<number | null>(null);

  const form = useForm<RecoveryFormData>({
    resolver: zodResolver(recoverySchema),
    defaultValues: {
      debtAmount: 8,
      debtUnit: 'hours',
      extraAmount: 30,
      extraUnit: 'minutes',
    },
  });

  const onSubmit = (data: RecoveryFormData) => {
    let debtInMinutes = data.debtUnit === 'hours' ? data.debtAmount * 60 : data.debtAmount;
    let extraInMinutes = data.extraUnit === 'hours' ? data.extraAmount * 60 : data.extraAmount;

    if (extraInMinutes <= 0) {
        form.setError("extraAmount", { type: "manual", message: "Extra sleep must be positive." });
        return;
    }
    
    const days = Math.ceil(debtInMinutes / extraInMinutes);
    setRecoveryDays(days);
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Create Your Recovery Plan</CardTitle>
              <CardDescription>Enter your sleep debt and how much extra sleep you can get per night.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="p-4 border rounded-lg">
                    <FormField
                        control={form.control}
                        name="debtAmount"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Total Sleep Debt</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.1" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="debtUnit"
                        render={({ field }) => (
                            <FormItem className='mt-2'>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex gap-4"
                                >
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="hours" /></FormControl>
                                        <FormLabel className="font-normal">Hours</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="minutes" /></FormControl>
                                        <FormLabel className="font-normal">Minutes</FormLabel>
                                    </FormItem>
                                </RadioGroup>
                            </FormItem>
                        )}
                    />
                </div>
                <div className="p-4 border rounded-lg">
                     <FormField
                        control={form.control}
                        name="extraAmount"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Extra Sleep Per Night</FormLabel>
                                <FormControl>
                                    <Input type="number" step="1" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="extraUnit"
                        render={({ field }) => (
                             <FormItem className='mt-2'>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex gap-4"
                                >
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="hours" /></FormControl>
                                        <FormLabel className="font-normal">Hours</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <FormControl><RadioGroupItem value="minutes" /></FormControl>
                                        <FormLabel className="font-normal">Minutes</FormLabel>
                                    </FormItem>
                                </RadioGroup>
                            </FormItem>
                        )}
                    />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg">
              <Clock className="w-5 h-5 mr-2" />
              Calculate Recovery Period
            </Button>
          </div>
        </form>
      </Form>
      
      {recoveryDays !== null && (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <TrendingUp className="w-6 h-6" />
                Your Recovery Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">It will take approximately</p>
            <p className="text-6xl font-bold text-primary">
              {recoveryDays} day{recoveryDays !== 1 ? 's' : ''}
            </p>
            <p className="mt-2 text-muted-foreground">
              to fully repay your sleep debt with this plan.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
