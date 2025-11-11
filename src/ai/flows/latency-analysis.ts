'use server';

/**
 * @fileOverview Analyzes sleep latency based on user habits and provides personalized feedback.
 *
 * - analyzeSleepLatency - A function that analyzes sleep latency.
 * - LatencyAnalysisInput - The input type for the analyzeSleepLatency function.
 * - LatencyAnalysisOutput - The return type for the analyzeSleepLatency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LatencyAnalysisInputSchema = z.object({
  latency: z.number().describe('The user\'s sleep latency in minutes.'),
  ageGroup: z.string().describe('The user\'s age group.'),
  caffeine: z.string().describe('Caffeine consumption before bed.'),
  screenTime: z.string().describe('Screen time in the hour before bed.'),
  lightLevel: z.string().describe('The light level in the bedroom.'),
  stressLevel: z.string().describe('The user\'s perceived stress level.'),
});
export type LatencyAnalysisInput = z.infer<typeof LatencyAnalysisInputSchema>;

const LatencyAnalysisOutputSchema = z.object({
  analysis: z.string().describe('A markdown-formatted analysis of the user\'s sleep latency based on their habits.'),
});
export type LatencyAnalysisOutput = z.infer<typeof LatencyAnalysisOutputSchema>;

export async function analyzeSleepLatency(
  input: LatencyAnalysisInput
): Promise<LatencyAnalysisOutput> {
  return latencyAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'latencyAnalysisPrompt',
  input: {schema: LatencyAnalysisInputSchema},
  output: {schema: LatencyAnalysisOutputSchema},
  prompt: `You are a sleep science expert. Analyze the user's sleep latency based on the provided data.
  Provide a concise, markdown-formatted analysis (2-4 paragraphs) explaining how their habits likely impact their sleep latency.
  
  User Data:
  - Age Group: {{ageGroup}}
  - Sleep Latency: {{latency}} minutes
  - Caffeine Intake: {{caffeine}}
  - Screen Time Before Bed: {{screenTime}}
  - Room Light Level: {{lightLevel}}
  - Stress Level: {{stressLevel}}

  Your analysis should:
  1.  Interpret the latency score (e.g., healthy, high, very low).
  2.  Connect the user's specific habits (caffeine, screen time, etc.) to the latency score.
  3.  Provide 2-3 actionable, positive suggestions.
  4.  Keep the tone expert, empathetic, and encouraging. Do not be judgmental.
  5.  Format the output as clean markdown. Use paragraphs and bullet points if needed. For bolding text, use <strong>html tags</strong> instead of markdown.
  `,
});

const latencyAnalysisFlow = ai.defineFlow(
  {
    name: 'latencyAnalysisFlow',
    inputSchema: LatencyAnalysisInputSchema,
    outputSchema: LatencyAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
