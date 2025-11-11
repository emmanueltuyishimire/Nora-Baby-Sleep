'use server';

/**
 * @fileOverview Generates personalized sleep tips based on sleep debt and habits.
 *
 * - generatePersonalizedSleepTips - A function that generates personalized sleep tips.
 */

import {ai} from '@/ai/genkit';
import {
  PersonalizedSleepTipsInputSchema,
  PersonalizedSleepTipsOutputSchema,
  type PersonalizedSleepTipsInput,
  type PersonalizedSleepTipsOutput,
} from '@/ai/schemas/personalized-sleep-tips';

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
