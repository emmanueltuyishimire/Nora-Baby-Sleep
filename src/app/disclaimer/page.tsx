import { Metadata } from 'next';
import { AlertTriangle } from 'lucide-react';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Disclaimer — Nora Baby Sleep',
  description: 'Important disclaimer regarding the use of information and tools provided by Nora Baby Sleep.',
  alternates: {
    canonical: '/disclaimer',
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "Home",
    "item": "https://norababysleep.store"
  },{
    "@type": "ListItem",
    "position": 2,
    "name": "Disclaimer",
    "item": "https://norababysleep.store/disclaimer"
  }]
};

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container max-w-3xl prose prose-lg">
          <div className="flex flex-col items-center gap-4 mb-8 text-center">
              <div className="p-3 rounded-full bg-destructive/10">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h1 className="font-headline">Disclaimer</h1>
          </div>
          
          <p className="text-lg text-center text-muted-foreground">
              The information provided by Nora Baby Sleep is for educational and informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
          </p>

          <h2 className="font-headline">No Medical Advice</h2>
          <p>
              The content, calculators, and tools on this website are not intended to be, and should not be interpreted as, medical advice. The information is designed to support, not replace, the relationship that exists between a user and their physician, pediatrician, or other healthcare provider.
          </p>
          <p>
              Never disregard professional medical advice or delay in seeking it because of something you have read on this website. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. If you think you may have a medical emergency, call your doctor or emergency services immediately.
          </p>

          <h2 className="font-headline">No Warranties</h2>
          <p>
              The tools and information on norababysleep.store are provided "as is" without any representations or warranties, express or implied. Nora Baby Sleep makes no representations or warranties in relation to the health and medical information on this website. We do not warrant that the information on this website will be constantly available, or available at all; or that the information on this website is complete, true, accurate, up-to-date, or non-misleading.
          </p>
          
          <h2 className="font-headline">Limitation of Liability</h2>
          <p>
              You agree not to hold us liable for any damages arising from or relating to your reliance on any of the medical information or tools provided on this website. By using this website, you agree that the exclusions and limitations of liability set out in this website disclaimer are reasonable. If you do not think they are reasonable, you must not use this website.
          </p>
        </div>
      </div>
    </>
  );
}
