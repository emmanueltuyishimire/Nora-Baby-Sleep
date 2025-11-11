'use server';

import {
  generatePersonalizedSleepTips,
  type PersonalizedSleepTipsInput,
} from '@/ai/flows/personalized-sleep-tips';

import {
  analyzeSleepLatency,
  type LatencyAnalysisInput,
} from '@/ai/flows/latency-analysis';

import {
  analyzeSleepDeprivationImpact,
  type SleepDeprivationImpactInput,
} from '@/ai/flows/sleep-deprivation-impact';

import {
  analyzeScreenTimeImpact,
  type ScreenTimeImpactInput,
} from '@/ai/flows/screen-time-impact';

import {
  analyzeProductivityImpact,
  type ProductivityImpactInput,
} from '@/ai/flows/productivity-impact';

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

export async function getDeprivationImpact(input: SleepDeprivationImpactInput) {
  try {
    const result = await analyzeSleepDeprivationImpact(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing sleep deprivation impact:', error);
    return { success: false, error: 'Failed to generate analysis. Please try again later.' };
  }
}

export async function analyzeScreenTime(input: ScreenTimeImpactInput) {
  try {
    const result = await analyzeScreenTimeImpact(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing screen time impact:', error);
    return { success: false, error: 'Failed to generate analysis. Please try again later.' };
  }
}

export async function analyzeProductivity(input: ProductivityImpactInput) {
  try {
    const result = await analyzeProductivityImpact(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error analyzing productivity impact:', error);
    return { success: false, error: 'Failed to generate analysis. Please try again later.' };
  }
}
