'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-sleep-tips.ts';
import '@/ai/flows/latency-analysis.ts';
import '@/ai/flows/sleep-deprivation-impact.ts';
import '@/ai/flows/screen-time-impact.ts';
import '@/ai/flows/productivity-impact.ts';
