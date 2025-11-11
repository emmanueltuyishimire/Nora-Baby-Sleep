import {z} from 'genkit';

export const SleepDeprivationImpactInputSchema = z.object({
  sleepDebt: z.number().describe("The user's estimated sleep debt in hours."),
  deprivationDuration: z
    .string()
    .describe('How many consecutive days the user has been sleep-deprived.'),
  symptoms: z
    .string()
    .describe(
      'A user-provided list or description of their primary symptoms.'
    ),
});
export type SleepDeprivationImpactInput = z.infer<
  typeof SleepDeprivationImpactInputSchema
>;

export const SleepDeprivationImpactOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A detailed, markdown-formatted analysis of the likely impacts of sleep deprivation based on the user\'s symptoms and sleep debt.'
    ),
});
export type SleepDeprivationImpactOutput = z.infer<
  typeof SleepDeprivationImpactOutputSchema
>;
