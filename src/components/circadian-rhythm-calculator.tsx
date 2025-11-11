'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Sunrise, Sparkles, User, Brain, Coffee, Bed } from 'lucide-react';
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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

const quizQuestions = [
  {
    id: 'q1',
    text: 'If you were entirely free to plan your day, what time would you naturally wake up?',
    options: [
      { text: '5:00 AM - 6:30 AM', points: 5 },
      { text: '6:30 AM - 7:45 AM', points: 4 },
      { text: '7:45 AM - 9:45 AM', points: 3 },
      { text: '9:45 AM - 11:00 AM', points: 2 },
      { text: '11:00 AM - 12:00 PM', points: 1 },
    ],
  },
  {
    id: 'q2',
    text: 'How alert do you feel during the first half-hour after waking up?',
    options: [
      { text: 'Not at all alert', points: 1 },
      { text: 'Slightly alert', points: 2 },
      { text: 'Fairly alert', points: 3 },
      { text: 'Very alert', points: 4 },
    ],
  },
  {
    id: 'q3',
    text: 'At what time of day do you feel you are at your absolute peak performance?',
    options: [
      { text: '8:00 AM - 10:00 AM', points: 4 },
      { text: '10:00 AM - 1:00 PM', points: 3 },
      { text: '1:00 PM - 5:00 PM', points: 2 },
      { text: '5:00 PM - 10:00 PM', points: 1 },
    ],
  },
  {
    id: 'q4',
    text: 'Do you consider yourself to be a...',
    options: [
      { text: 'Definite "morning" type', points: 6 },
      { text: 'More "morning" than "evening"', points: 4 },
      { text: 'More "evening" than "morning"', points: 2 },
      { text: 'Definite "evening" type', points: 0 },
    ],
  },
    {
    id: 'q5',
    text: 'You have to do two hours of physically hard work. If you were free to choose, when would you do it?',
    options: [
      { text: '8:00 AM - 10:00 AM', points: 4 },
      { text: '11:00 AM - 1:00 PM', points: 3 },
      { text: '3:00 PM - 5:00 PM', points: 2 },
      { text: '7:00 PM - 9:00 PM', points: 1 },
    ],
  },
];

const formSchema = z.object({
  q1: z.string({ required_error: 'Please select an option.' }),
  q2: z.string({ required_error: 'Please select an option.' }),
  q3: z.string({ required_error: 'Please select an option.' }),
  q4: z.string({ required_error: 'Please select an option.' }),
  q5: z.string({ required_error: 'Please select an option.' }),
});

type FormData = z.infer<typeof formSchema>;
type Chronotype = 'Morning Lark' | 'Hummingbird' | 'Night Owl';

interface Result {
  type: Chronotype;
  score: number;
  title: string;
  description: string;
  advice: { icon: React.ReactNode, text: string }[];
}

export function CircadianRhythmCalculator() {
  const [result, setResult] = useState<Result | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    let score = 0;
    Object.values(data).forEach(val => {
        score += parseInt(val, 10);
    });

    let chronotype: Result;
    if (score >= 18) {
      chronotype = {
        type: 'Morning Lark',
        score,
        title: 'You are a Morning Lark!',
        description: "You're naturally an early riser and feel most energetic and productive in the first half of the day. You function best with an 'early to bed, early to rise' schedule.",
        advice: [
            { icon: <Bed className="w-5 h-5"/>, text: "Protect your early bedtime (9-10 PM) to align with your natural rhythm." },
            { icon: <Brain className="w-5 h-5"/>, text: "Schedule your most demanding tasks and important meetings before lunch." },
            { icon: <Coffee className="w-5 h-5"/>, text: "Avoid afternoon caffeine; your body is extra sensitive to it." }
        ]
      };
    } else if (score >= 10) {
      chronotype = {
        type: 'Hummingbird',
        score,
        title: 'You are a Hummingbird!',
        description: "You're an intermediate type, neither a strong morning person nor a strong evening person. Your energy is relatively stable, giving you great flexibility in your schedule.",
        advice: [
            { icon: <Bed className="w-5 h-5"/>, text: "A consistent sleep schedule (10-11 PM bedtime) is your superpower for maintaining stable energy." },
            { icon: <Brain className="w-5 h-5"/>, text: "Your peak focus is likely mid-morning to early afternoon. Plan accordingly." },
            { icon: <Coffee className="w-5 h-5"/>, text: "Watch out for the natural mid-afternoon energy dip. A short walk is better than late caffeine." }
        ]
      };
    } else {
      chronotype = {
        type: 'Night Owl',
        score,
        title: 'You are a Night Owl!',
        description: "You feel most alive and productive in the late afternoon and evening. Early mornings can be a real struggle as your internal clock is programmed to run later.",
        advice: [
            { icon: <Bed className="w-5 h-5"/>, text: "Your ideal bedtime is later (11 PM - 1 AM). Don't fight it if your schedule allows." },
            { icon: <Brain className="w-5 h-5"/>, text: "Save your creative and deep-focus work for the afternoon and evening when your brain is firing on all cylinders." },
            { icon: <Sunrise className="w-5 h-5"/>, text: "Get bright morning sunlight immediately upon waking to help advance your body clock and feel more alert." }
        ]
      };
    }
    setResult(chronotype);
  };

  return (
    <div className="space-y-8">
      {!result ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Chronotype Quiz</CardTitle>
                <CardDescription>Answer these questions based on your natural tendencies, not your current schedule.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {quizQuestions.map((q, index) => (
                  <FormField
                    key={q.id}
                    control={form.control}
                    name={q.id as keyof FormData}
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>{index + 1}. {q.text}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            {q.options.map(option => (
                              <FormItem key={option.text} className="flex items-center space-x-3 space-y-0 p-3 rounded-md has-[:checked]:bg-accent">
                                <FormControl>
                                  <RadioGroupItem value={String(option.points)} />
                                </FormControl>
                                <FormLabel className="font-normal w-full">{option.text}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <Button type="submit" size="lg">
                <Sparkles className="w-5 h-5 mr-2" />
                Discover My Chronotype
              </Button>
            </div>
          </form>
        </Form>
      ) : (
        <Card className="text-center animate-in fade-in-0 duration-500">
          <CardHeader>
             <div className="flex justify-center mb-4">
                 <div className="p-3 rounded-full bg-accent">
                    <Sunrise className="w-10 h-10 text-primary" />
                </div>
            </div>
            <CardTitle className="text-3xl">{result.title}</CardTitle>
            <CardDescription className="max-w-md mx-auto">{result.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-md bg-muted/50">
                <h4 className="font-semibold text-left mb-3">Personalized Advice:</h4>
                <ul className="space-y-3 text-left">
                {result.advice.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <span className="flex items-center justify-center w-8 h-8 mt-1 rounded-full bg-primary/10 text-primary shrink-0">
                            {item.icon}
                        </span>
                        <span>{item.text}</span>
                    </li>
                ))}
                </ul>
            </div>
            <Button onClick={() => { form.reset(); setResult(null); }} variant="outline">
              Take the Quiz Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
