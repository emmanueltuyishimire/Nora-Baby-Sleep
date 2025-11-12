import { MetadataRoute } from 'next';

const URL = 'https://norababysleep.store';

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

export async function GET() {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
    .map((page) => {
      const priority = page === '' ? 1.0 : (page === '/calculators' ? 0.9 : 0.8);
      return `
    <url>
      <loc>${URL}${page}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>${priority}</priority>
    </url>
  `;
    })
    .join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
