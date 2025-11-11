'use server';

/**
 * @fileOverview Analyzes the impact of screen time on sleep quality.
 *
 * - analyzeScreenTimeImpact - A function that analyzes screen time habits.
 */

import {ai} from '@/ai/genkit';
import {
  ScreenTimeImpactInputSchema,
  ScreenTimeImpactOutputSchema,
  type ScreenTimeImpactInput,
  type ScreenTimeImpactOutput,
} from '@/ai/schemas/screen-time-impact';

export async function analyzeScreenTimeImpact(
  input: ScreenTimeImpactInput
): Promise<ScreenTimeImpactOutput> {
  const screenTimeImpactFlow = ai.defineFlow(
    {
      name: 'screenTimeImpactFlow',
      inputSchema: ScreenTimeImpactInputSchema,
      outputSchema: ScreenTimeImpactOutputSchema,
    },
    async input => {
      const prompt = ai.definePrompt({
        name: 'screenTimeImpactPrompt',
        input: {schema: ScreenTimeImpactInputSchema},
        output: {schema: ScreenTimeImpactOutputSchema},
        prompt: `You are a sleep scientist and expert on the effects of blue light. A user has provided data on their screen time habits. Your task is to provide a detailed, science-backed analysis of how their habits are likely impacting their sleep.

User Data:
- Total Daily Screen Time: {{totalScreenTime}}
- Screen Time in Last Hour Before Bed: {{lastHourScreenTime}}
- Primary Device Type: {{deviceType}}
- Primary Activity Type: {{activityType}}

Your analysis should be structured as follows:
1.  Start with a clear summary of the primary issue based on their inputs (e.g., "Your evening screen time is likely delaying your sleep onset.").
2.  Create a "The Science of Blue Light & Melatonin" section. Explain in simple terms how blue light from screens suppresses the production of melatonin, the 'sleep hormone', and shifts the body's internal clock (circadian rhythm).
3.  Create a "Personalized Impact Analysis" section. Based on their specific inputs (device type, activity, duration), explain the likely consequences. For example:
    - If they use a phone close to their face, explain that the intensity of blue light is higher.
    - If their activity is interactive (gaming, scrolling), explain that this also stimulates the brain, making it harder to wind down, in addition to the blue light effect.
    - Connect their habits to common problems like high sleep latency (trouble falling asleep), reduced deep sleep, and morning grogginess.
4.  Create an "Actionable Recommendations" section. Provide 2-3 clear, practical steps they can take to mitigate these effects. Examples:
    - "Implement a 'digital sunset' 60-90 minutes before bed."
    - "Enable 'Night Shift' or 'Eye Comfort Shield' on your devices in the evening."
    - "If you must use screens, opt for a TV across the room rather than a phone."
5.  Finally, recommend 1-2 other relevant tools from the site. For example, you could suggest the "Caffeine Cutoff Calculator" as another way to manage sleep hygiene or the "Ideal Bedtime Calculator" to establish a consistent routine. Phrase it like: "To further optimize your sleep, you may find the [Calculator Name] helpful."

IMPORTANT FORMATTING RULES:
- Use clean HTML for formatting. Use paragraphs, bullet points, and lists for clarity.
- For all bolding, you MUST use <strong>html tags</strong>. Do NOT use markdown asterisks (* or **).
- For section titles, use a new paragraph with the title in <strong> tags. Do NOT use markdown hashtags (#).`,
      });
      const {output} = await prompt(input);
      return output!;
    }
  );
  return screenTimeImpactFlow(input);
}
