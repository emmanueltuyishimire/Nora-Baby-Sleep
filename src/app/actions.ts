'use server';

import { generatePersonalizedSleepTips, PersonalizedSleepTipsInput } from '@/ai/flows/personalized-sleep-tips';
import { analyzeSleepLatency, LatencyAnalysisInput } from '@/ai/flows/latency-analysis';

export async function getSleepTips(input: PersonalizedSleepTipsInput) {
  try {
    const result = await generatePersonalizedSleepTips(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating sleep tips:', error);
    return { success: false, error: 'Failed to generate tips. Please try again later.' };
  }
}

export async function analyzeLatency(input: LatencyAnalysisInput) {
  try {
    const result = await analyzeSleepLatency(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing latency:', error);
    return { success: false, error: 'Failed to generate analysis. Please try again later.' };
  }
}
