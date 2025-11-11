import {z} from 'genkit';

export const LatencyAnalysisInputSchema = z.object({
  latency: z.number().describe("The user's sleep latency in minutes."),
  ageGroup: z.string().describe("The user's age group."),
  caffeine: z.string().describe('Caffeine consumption before bed.'),
  screenTime: z.string().describe('Screen time in the hour before bed.'),
  lightLevel: z.string().describe('The light level in the bedroom.'),
  stressLevel: z.string().describe("The user's perceived stress level."),
});
export type LatencyAnalysisInput = z.infer<typeof LatencyAnalysisInputSchema>;

export const LatencyAnalysisOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      "A markdown-formatted analysis of the user's sleep latency based on their habits."
    ),
});
export type LatencyAnalysisOutput = z.infer<
  typeof LatencyAnalysisOutputSchema
>;
