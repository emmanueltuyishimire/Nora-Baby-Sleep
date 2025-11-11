import { Metadata } from 'next';
import { Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — Nora Sleep Tools',
  description: 'Read the privacy policy for Nora Sleep Tools to understand how we handle your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container max-w-3xl prose prose-lg">
        <div className="flex flex-col items-center gap-4 mb-8 text-center">
            <div className="p-3 rounded-full bg-accent">
                 <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-headline">Privacy Policy</h1>
        </div>
        
        <p className="text-lg text-center text-muted-foreground">
            Last Updated: [Date]
        </p>

        <p>
            Welcome to Nora Sleep Tools ("we," "our," or "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and tools.
        </p>
        
        <p className='p-4 text-center border rounded-lg bg-muted'>
            <strong>Note:</strong> This is a template privacy policy. You must replace the content with your own official Privacy Policy tailored to your specific data practices and legal requirements.
        </p>

        <h2 className="font-headline">1. Information We Collect</h2>
        <p>
            We may collect information that you provide directly to us when you use our tools, such as age, sleep times, and habit descriptions. We do not collect personally identifiable information (PII) unless you voluntarily provide it to us (e.g., through a contact form).
        </p>

        <h3 className="font-headline">AI Data Usage</h3>
        <p>
            Data submitted to our AI-powered calculators is processed to generate personalized tips and analyses. We do not store this input data after the analysis is complete. The data is sent to a third-party AI provider (e.g., Google) for processing and is subject to their privacy policies.
        </p>

        <h2 className="font-headline">2. How We Use Your Information</h2>
        <p>
            We use the information we collect to:
        </p>
        <ul className="list-disc">
            <li>Provide, operate, and maintain our website and tools.</li>
            <li>Improve, personalize, and expand our services.</li>
            <li>Understand and analyze how you use our website.</li>
            <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the website.</li>
        </ul>

        <h2 className="font-headline">3. Sharing Your Information</h2>
        <p>
            We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website, so long as those parties agree to keep this information confidential.
        </p>

        <h2 className="font-headline">4. Data Security</h2>
        <p>
            We use administrative, technical, and physical security measures to help protect your information. While we have taken reasonable steps to secure the information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
        </p>

        <h2 className="font-headline">5. Changes to This Privacy Policy</h2>
        <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
        </p>

        <h2 className="font-headline">6. Contact Us</h2>
        <p>
            If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@norababysleep.store">support@norababysleep.store</a>.
        </p>
      </div>
    </div>
  );
}
