'use server';

/**
 * @fileOverview Generates personalized sleep tips based on sleep debt and habits.
 *
 * - generatePersonalizedSleepTips - A function that generates personalized sleep tips.
 * - PersonalizedSleepTipsInput - The input type for the generatePersonalizedSleepTips function.
 * - PersonalizedSleepTipsOutput - The return type for the generatePersonalizedSleepTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSleepTipsInputSchema = z.object({
  sleepDebt: z.number().describe('The user\'s current sleep debt in hours.'),
  sleepHabits: z.string().describe('A description of the user\'s sleep habits.'),
});
export type PersonalizedSleepTipsInput = z.infer<typeof PersonalizedSleepTipsInputSchema>;

const PersonalizedSleepTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('An array of personalized sleep tips.'),
});
export type PersonalizedSleepTipsOutput = z.infer<typeof PersonalizedSleepTipsOutputSchema>;

export async function generatePersonalizedSleepTips(
  input: PersonalizedSleepTipsInput
): Promise<PersonalizedSleepTipsOutput> {
  return personalizedSleepTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSleepTipsPrompt',
  input: {schema: PersonalizedSleepTipsInputSchema},
  output: {schema: PersonalizedSleepTipsOutputSchema},
  prompt: `You are a sleep expert. Generate personalized sleep tips for the user based on their sleep debt and habits.

  Sleep Debt: {{sleepDebt}} hours
  Sleep Habits: {{sleepHabits}}

  Provide the tips as a numbered list.
`,
});

const personalizedSleepTipsFlow = ai.defineFlow(
  {
    name: 'personalizedSleepTipsFlow',
    inputSchema: PersonalizedSleepTipsInputSchema,
    outputSchema: PersonalizedSleepTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
