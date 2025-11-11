'use server';

/**
 * @fileOverview Analyzes the cognitive, emotional, and physical impact of sleep deprivation.
 *
 * - analyzeSleepDeprivationImpact - A function that analyzes sleep deprivation symptoms.
 */

import {ai} from '@/ai/genkit';
import {
  SleepDeprivationImpactInputSchema,
  SleepDeprivationImpactOutputSchema,
  type SleepDeprivationImpactInput,
  type SleepDeprivationImpactOutput,
} from '@/ai/schemas/sleep-deprivation-impact';

export async function analyzeSleepDeprivationImpact(
  input: SleepDeprivationImpactInput
): Promise<SleepDeprivationImpactOutput> {
  return sleepDeprivationImpactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sleepDeprivationImpactPrompt',
  input: {schema: SleepDeprivationImpactInputSchema},
  output: {schema: SleepDeprivationImpactOutputSchema},
  prompt: `You are a sleep science and neuroscience expert. A user has provided information about their sleep deprivation and the symptoms they are experiencing. Your task is to provide a detailed analysis of how their sleep debt is likely impacting their cognitive function, mood, and physical well-being.

  User Data:
  - Sleep Debt: {{sleepDebt}} hours
  - Duration of Deprivation: {{deprivationDuration}}
  - Reported Symptoms: "{{symptoms}}"

  Your analysis should be structured as follows:
  1.  Start with an empathetic acknowledgment of their situation.
  2.  Create a "Cognitive Impacts" section. Based on their reported symptoms and sleep debt, explain the likely effects on focus, decision-making, memory, and creativity.
  3.  Create a "Mood & Emotional Regulation" section. Explain how sleep debt affects emotional stability, stress resilience, and can lead to irritability or low mood.
  4.  Create a "Physical Health & Performance" section. Discuss the potential impacts on energy levels, reaction time, immune function, and physical recovery.
  5.  Conclude with a brief, encouraging summary and suggest 1-2 immediate, actionable steps they can take, like prioritizing a slightly earlier bedtime or taking a strategic nap.
  
  Keep the tone expert, clear, and supportive. Use markdown for formatting, including bolding key terms with <strong>html tags</strong> and using bullet points for clarity.`,
});

const sleepDeprivationImpactFlow = ai.defineFlow(
  {
    name: 'sleepDeprivationImpactFlow',
    inputSchema: SleepDeprivationImpactInputSchema,
    outputSchema: SleepDeprivationImpactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
