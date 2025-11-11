'use server';

import { generatePersonalizedSleepTips, PersonalizedSleepTipsInput } from '@/ai/flows/personalized-sleep-tips';

export async function getSleepTips(input: PersonalizedSleepTipsInput) {
  try {
    const result = await generatePersonalizedSleepTips(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating sleep tips:', error);
    return { success: false, error: 'Failed to generate tips. Please try again later.' };
  }
}
