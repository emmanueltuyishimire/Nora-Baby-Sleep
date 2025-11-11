'use client';
import {
  Calculator,
  Percent,
  Recycle,
  Clock,
  Timer,
  Bed,
  Baby,
  CalendarDays,
  ToyBrick,
  ClipboardList,
  Hourglass,
  TrendingUp,
  BatteryCharging,
  BrainCircuit,
  Sunrise,
  Plane,
  Coffee,
  Smartphone,
} from 'lucide-react';

export const sleepDurationTools = [
  {
    title: 'Sleep Debt Calculator',
    description: 'Estimate your accumulated sleep deficit based on your weekly sleep.',
    href: '/sleep-debt-calculator',
    icon: <Calculator className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Sleep Efficiency Calculator',
    description: 'Measures percentage of time asleep vs. time in bed.',
    href: '/sleep-efficiency-calculator',
    icon: <Percent className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Sleep Cycle Calculator',
    description: 'Suggests optimal wake-up times based on 90-min sleep cycles.',
    href: '/sleep-cycle-calculator',
    icon: <Recycle className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Sleep Latency Calculator',
    description: 'Estimates how long it takes you to fall asleep.',
    href: '/sleep-latency-calculator',
    icon: <Timer className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Wake-Up Time Calculator',
    description: 'Finds the best wake-up time for better rest.',
    href: '/wake-up-time-calculator',
    icon: <Clock className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Ideal Bedtime Calculator',
    description: 'Suggests bedtime based on desired wake-up and age.',
    href: '/ideal-bedtime-calculator',
    icon: <Bed className="w-8 h-8 text-primary" />,
  },
];

export const babySleepTools = [
  {
    title: 'Baby Nap Calculator',
    description: 'Suggests nap duration and timing by age.',
    href: '/baby-nap-calculator',
    icon: <Baby className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Baby Sleep Schedule Calculator',
    description: 'Generates daily sleep-wake routines.',
    href: '/baby-sleep-schedule-calculator',
    icon: <CalendarDays className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Toddler Sleep Calculator',
    description: 'Calculates total daily sleep for toddlers.',
    href: '/toddler-sleep-calculator',
    icon: <ToyBrick className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Newborn Sleep Tracker',
    description: 'Logs total daily sleep time for newborns.',
    href: '/newborn-sleep-tracker',
    icon: <ClipboardList className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Bedtime by Age Calculator',
    description: 'Recommends ideal bedtime for infants to teens.',
    href: '/bedtime-by-age-calculator',
    icon: <Hourglass className="w-8 h-8 text-primary" />,
  },
];

export const recoveryTools = [
  {
    title: 'Sleep Recovery Calculator',
    description: 'Shows how many nights to recover from sleep loss.',
    href: '/sleep-recovery-calculator',
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Nap Duration Calculator',
    description: 'Suggests best nap length (power nap vs full cycle).',
    href: '/nap-duration-calculator',
    icon: <BatteryCharging className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Sleep Deprivation Impact Calculator',
    description: 'Estimates cognitive or mood loss from poor sleep.',
    href: '/sleep-deprivation-impact-calculator',
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Circadian Rhythm Calculator',
    description: 'Discover if you are a night owl or an early bird.',
    href: '/circadian-rhythm-calculator',
    icon: <Sunrise className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Jet Lag Recovery Calculator',
    description: 'Estimates adjustment time for new time zones.',
    href: '/jet-lag-recovery-calculator',
    icon: <Plane className="w-8 h-8 text-primary" />,
  },
];

export const lifestyleTools = [
  {
    title: 'Caffeine Cutoff Calculator',
    description: 'Suggests last safe time to consume caffeine.',
    href: '/caffeine-cutoff-calculator',
    icon: <Coffee className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Screen Time Sleep Impact Calculator',
    description: 'Estimates sleep loss from device usage.',
    href: '/screen-time-sleep-impact-calculator',
    icon: <Smartphone className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Sleep & Productivity Calculator',
    description: 'Measures work efficiency loss due to sleep deprivation.',
    href: '/sleep-productivity-loss-calculator',
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
  },
];

export const allTools = [
    ...sleepDurationTools,
    ...babySleepTools,
    ...recoveryTools,
    ...lifestyleTools
];