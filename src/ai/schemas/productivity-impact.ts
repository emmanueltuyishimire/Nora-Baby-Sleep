import {z} from 'genkit';

export const ProductivityImpactInputSchema = z.object({
  avgSleepHours: z.string().describe('The user\'s self-reported average hours of sleep per night.'),
  consistency: z.string().describe('How consistent the user\'s sleep schedule is (e.g., consistent, social jetlag).'),
  productivityIssues: z.string().describe('A user-provided description of their productivity problems at work.'),
});
export type ProductivityImpactInput = z.infer<typeof ProductivityImpactInputSchema>;

export const ProductivityImpactOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A detailed, HTML-formatted analysis of how sleep patterns are impacting workplace productivity, with actionable advice.'
    ),
});
export type ProductivityimpactOutput = z.infer<
  typeof ProductivityImpactOutputSchema
>;
