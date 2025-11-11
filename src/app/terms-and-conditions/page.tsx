import { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Terms and Conditions — Nora Baby Sleep',
  description: 'Read the Terms and Conditions for using the Nora Baby Sleep website and tools.',
  alternates: {
    canonical: '/terms-and-conditions',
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
    "name": "Terms & Conditions",
    "item": "https://norababysleep.store/terms-and-conditions"
  }]
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container max-w-3xl prose prose-lg">
          <div className="flex flex-col items-center gap-4 mb-8 text-center">
              <div className="p-3 rounded-full bg-accent">
                  <FileText className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-headline">Terms and Conditions</h1>
          </div>
          
          <p className="text-lg text-center text-muted-foreground">
              Last Updated: 12/11/2025
          </p>
          
          <p>
              Welcome to Nora Baby Sleep (the "Service"), operated by norababysleep.store ("we", "us", or "our"). These Terms and Conditions ("Terms") govern your use of our website located at norababysleep.store and the tools and information provided therein. Please read these Terms carefully before using our Service.
          </p>

          <h2 className="font-headline">1. Acceptance of Terms</h2>
          <p>
              By accessing or using the Service, you agree to be bound by these Terms and our <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree with any part of these Terms, you must not use the Service. Your continued use of the Service constitutes your acceptance of these Terms, which may be updated by us from time to time.
          </p>

          <h2 className="font-headline">2. Description of Service</h2>
          <p>
              Nora Baby Sleep provides a suite of free, online calculators, educational guides, and AI-powered analytical tools designed to help users better understand sleep health for themselves and their families. These tools are for informational and educational purposes only.
          </p>

          <h2 className="font-headline">3. Disclaimer: Not Medical Advice</h2>
          <p>
              <strong>The most critical point for you to understand is that our Service does not provide medical advice.</strong> The content, calculators, AI-generated analyses, and any other information on this website are not intended to be a substitute for professional medical advice, diagnosis, or treatment. Our tools provide generalized information and calculations based on established sleep science averages and user-provided data.
          </p>
          <p>
              Always seek the advice of a qualified health provider (such as a physician, pediatrician, or sleep specialist) with any questions you may have regarding a medical condition or the health and well-being of yourself or your child. Never disregard professional medical advice or delay in seeking it because of something you have read on this website. For a complete understanding of our limitations, please review our full <Link href="/disclaimer">Disclaimer</Link>.
          </p>

          <h2 className="font-headline">4. Use of AI-Powered Tools</h2>
          <p>
              Several of our calculators use third-party generative artificial intelligence (AI) to provide personalized analyses based on the data you provide. While these tools are designed to offer helpful insights, you acknowledge that:
          </p>
          <ul className="list-disc">
              <li>AI-generated content may contain inaccuracies or errors. It is not guaranteed to be correct, complete, or up-to-date.</li>
              <li>The analyses are automated and do not represent the opinion of a human medical professional.</li>
              <li>Your use of AI-powered tools is at your own risk. The input data you provide is processed as described in our <Link href="/privacy-policy">Privacy Policy</Link>.</li>
          </ul>

          <h2 className="font-headline">5. User Conduct and Responsibilities</h2>
          <p>
              You agree to use the Service only for lawful purposes. You are responsible for the accuracy of the data you input into the calculators. You agree not to use the Service in any way that could damage, disable, or impair the Service or interfere with any other party's use of the Service.
          </p>

          <h2 className="font-headline">6. Intellectual Property</h2>
          <p>
              The Service and all of its original content, including but not limited to the text, graphics, logos, icons, calculators, tools, and the arrangement thereof, are the exclusive property of norababysleep.store and are protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works of any part of the Service without our express written permission.
          </p>
          
          <h2 className="font-headline">7. Limitation of Liability</h2>
          <p>
              In no event shall norababysleep.store, its owners, employees, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, damages for loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage.
          </p>

          <h2 className="font-headline">8. Governing Law</h2>
          <p>
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which norababysleep.store is based, without regard to its conflict of law provisions.
          </p>
          
          <h2 className="font-headline">9. Changes to Terms</h2>
          <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect by updating the "Last Updated" date on this page. What constitutes a material change will be determined at our sole discretion.
          </p>

          <h2 className="font-headline">10. Contact Us</h2>
          <p>
              If you have any questions about these Terms, please <Link href="/contact">contact us</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
