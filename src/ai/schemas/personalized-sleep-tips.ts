import {z} from 'genkit';

export const PersonalizedSleepTipsInputSchema = z.object({
  sleepDebt: z.number().describe("The user's current sleep debt in hours."),
  sleepHabits: z
    .string()
    .describe("A description of the user's sleep habits."),
});
export type PersonalizedSleepTipsInput = z.infer<
  typeof PersonalizedSleepTipsInputSchema
>;

export const PersonalizedSleepTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('An array of personalized sleep tips.'),
});
export type PersonalizedSleepTipsOutput = z.infer<
  typeof PersonalizedSleepTipsOutputSchema
>;
