import { MetadataRoute } from 'next';

const URL = 'https://norababysleep.store';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/calculators',
    '/about',
    '/contact',
    '/disclaimer',
    '/privacy-policy',
    '/terms-and-conditions',
    '/sleep-debt-calculator',
    '/sleep-efficiency-calculator',
    '/sleep-cycle-calculator',
    '/sleep-latency-calculator',
    '/wake-up-time-calculator',
    '/ideal-bedtime-calculator',
    '/baby-nap-calculator',
    '/baby-sleep-schedule-calculator',
    '/toddler-sleep-calculator',
    '/newborn-sleep-tracker',
    '/bedtime-by-age-calculator',
    '/sleep-recovery-calculator',
    '/nap-duration-calculator',
    '/sleep-deprivation-impact-calculator',
    '/circadian-rhythm-calculator',
    '/jet-lag-recovery-calculator',
    '/caffeine-cutoff-calculator',
    '/screen-time-sleep-impact-calculator',
    '/sleep-productivity-loss-calculator',
  ];

  return pages.map((page) => ({
    url: `${URL}${page}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: page === '' ? 1.0 : (page === '/calculators' ? 0.9 : 0.8),
  }));
}
