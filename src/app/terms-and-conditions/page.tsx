import { Metadata } from 'next';
import { FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and Conditions — Nora Sleep Tools',
  description: 'Read the terms and conditions for using Nora Sleep Tools.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container max-w-3xl prose prose-lg">
        <div className="flex flex-col items-center gap-4 mb-8 text-center">
            <div className="p-3 rounded-full bg-accent">
                 <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-headline">Terms and Conditions</h1>
        </div>
        
        <p className="text-lg text-center text-muted-foreground">
            Last Updated: [Date]
        </p>
        
        <p>
            Please read these Terms and Conditions ("Terms") carefully before using the norababysleep.store website (the "Service") operated by Nora Sleep Tools ("us", "we", or "our").
        </p>

        <p className='p-4 text-center border rounded-lg bg-muted'>
            <strong>Note:</strong> This is a template for Terms and Conditions. It is not legal advice. You must replace this content with your own official terms, drafted in consultation with a legal professional.
        </p>

        <h2 className="font-headline">1. Acceptance of Terms</h2>
        <p>
            By accessing and using our Service, you accept and agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
        </p>

        <h2 className="font-headline">2. Use of Tools and Information</h2>
        <p>
            The calculators, guides, and all other content on this website are for informational and educational purposes only. They are not intended as a substitute for professional medical advice, diagnosis, or treatment. Please see our <a href="/disclaimer">Disclaimer</a> for more information.
        </p>

        <h2 className="font-headline">3. Intellectual Property</h2>
        <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of Nora Sleep Tools and its licensors.
        </p>
        
        <h2 className="font-headline">4. Limitation of Liability</h2>
        <p>
            In no event shall Nora Sleep Tools, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
        </p>

        <h2 className="font-headline">5. Governing Law</h2>
        <p>
            These Terms shall be governed and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.
        </p>
        
        <h2 className="font-headline">6. Changes to Terms</h2>
        <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect.
        </p>

        <h2 className="font-headline">7. Contact Us</h2>
        <p>
            If you have any questions about these Terms, please <a href="/contact">contact us</a>.
        </p>
      </div>
    </div>
  );
}
