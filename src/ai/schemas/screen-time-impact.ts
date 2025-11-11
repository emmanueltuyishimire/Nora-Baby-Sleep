import {z} from 'genkit';

export const ScreenTimeImpactInputSchema = z.object({
  totalScreenTime: z.string().describe('Total hours of daily screen time.'),
  lastHourScreenTime: z.string().describe('Amount of screen time in the final hour before bed.'),
  deviceType: z.string().describe('The primary type of screen device used.'),
  activityType: z.string().describe('The type of activity performed on the screen (passive vs. interactive).'),
});
export type ScreenTimeImpactInput = z.infer<typeof ScreenTimeImpactInputSchema>;

export const ScreenTimeImpactOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A detailed, HTML-formatted analysis of how screen time habits are impacting sleep, including the effect of blue light on melatonin.'
    ),
});
export type ScreenTimeImpactOutput = z.infer<
  typeof ScreenTimeImpactOutputSchema
>;
