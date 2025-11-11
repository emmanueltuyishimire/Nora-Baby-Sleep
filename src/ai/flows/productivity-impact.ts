
'use server';

/**
 * @fileOverview Analyzes the impact of sleep deprivation on workplace productivity.
 *
 * - analyzeProductivityImpact - A function that analyzes productivity loss.
 */

import {ai} from '@/ai/genkit';
import {
  ProductivityImpactInputSchema,
  ProductivityImpactOutputSchema,
  type ProductivityImpactInput,
  type ProductivityImpactOutput,
} from '@/ai/schemas/productivity-impact';

export async function analyzeProductivityImpact(
  input: ProductivityImpactInput
): Promise<ProductivityImpactOutput> {
  const productivityImpactFlow = ai.defineFlow(
    {
      name: 'productivityImpactFlow',
      inputSchema: ProductivityImpactInputSchema,
      outputSchema: ProductivityImpactOutputSchema,
    },
    async input => {
      const prompt = ai.definePrompt({
        name: 'productivityImpactPrompt',
        input: {schema: ProductivityImpactInputSchema},
        output: {schema: ProductivityimpactOutputSchema},
        prompt: `You are an occupational psychologist and sleep science expert. A user has provided data about their sleep habits and self-reported productivity issues. Your task is to provide a detailed, science-backed analysis of how their sleep is likely impacting their work performance.

User Data:
- Average Hours Slept Per Night: {{avgSleepHours}}
- Consistency of Sleep Schedule: {{consistency}}
- Reported Productivity Issues: "{{productivityIssues}}"

Your analysis should be structured as follows:
1.  Start with a clear, empathetic summary linking their sleep to their reported issues (e.g., "Your inconsistent sleep schedule and sleep deficit are likely the primary drivers of the 'brain fog' and 'lack of focus' you're experiencing at work.").
2.  Create a "The Sleep-Productivity Link" section. Explain in simple terms how key cognitive functions required for work—like attention, executive function (planning, decision-making), and memory—are restored during sleep. Mention the role of the prefrontal cortex.
3.  Create a "Personalized Impact Analysis" section. Based on their specific inputs, explain the likely consequences:
    - If sleep hours are low, explain the direct impact on focus and the increased likelihood of errors.
    - If consistency is low (e.g., 'social jetlag'), explain how this disrupts their circadian rhythm, leading to feelings similar to jet lag and reduced peak performance.
    - Connect their reported issues (e.g., "trouble with complex tasks") to specific neurological impacts (e.g., "This difficulty stems from impaired executive function, as your prefrontal cortex isn't getting the restorative deep sleep it needs to operate effectively.").
4.  Create an "Actionable Recommendations" section. Provide 2-3 clear, practical steps they can take. Examples:
    - "Prioritize a consistent wake-up time, even on weekends, to stabilize your circadian rhythm."
    - "Use the Ideal Bedtime Calculator to establish a sleep schedule that provides at least 7-8 hours of sleep opportunity."
    - "If you feel an afternoon slump, opt for a 20-minute power nap instead of caffeine."
5.  Finally, recommend 1-2 other relevant tools from the site. For example, you could suggest the "Sleep Debt Calculator" to quantify their deficit or the "Caffeine Cutoff Calculator" to manage stimulants. Phrase it like: "To further optimize your performance, you may find the [Calculator Name] helpful."

IMPORTANT FORMATTING RULES:
- Use clean HTML for formatting. Use paragraphs, bullet points, and lists for clarity.
- For all bolding, you MUST use <strong>html tags</strong>. Do NOT use markdown asterisks (* or **).
- For section titles, use a new paragraph with the title in <strong> tags. Do NOT use markdown hashtags (#).`,
      });
      const {output} = await prompt(input);
      return output!;
    }
  );
  return productivityImpactFlow(input);
}
