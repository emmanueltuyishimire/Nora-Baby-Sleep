import { Metadata } from 'next';
import { Shield } from 'lucide-react';
import Link from 'next/link';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Privacy Policy — Nora Baby Sleep',
  description: 'Read the privacy policy for Nora Baby Sleep to understand how we collect, use, and protect your information.',
  alternates: {
    canonical: '/privacy-policy',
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
    "name": "Privacy Policy",
    "item": "https://norababysleep.store/privacy-policy"
  }]
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container max-w-3xl prose prose-lg">
          <div className="flex flex-col items-center gap-4 mb-8 text-center">
              <div className="p-3 rounded-full bg-accent">
                  <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-headline">Privacy Policy</h1>
          </div>
          
          <p className="text-lg text-center text-muted-foreground">
              Last Updated: 12/11/2025
          </p>

          <p>
              Welcome to Nora Baby Sleep ("we," "our," or "us"). We are committed to protecting your privacy and handling your data in an open and transparent manner. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, norababysleep.store (the "Service"), including our sleep calculators and AI-powered tools.
          </p>
          <p>
              By using our Service, you agree to the collection and use of information in accordance with this policy.
          </p>

          <h2 className="font-headline">1. Information We Collect</h2>
          <p>
              Our Service is designed to be used with minimal data collection. We collect the following types of information:
          </p>
          <p>
              <strong>a) Non-Personally Identifiable Information (Non-PII):</strong> When you use our calculators and tools, you provide non-personal data such as age groups, sleep times, wake-up times, and descriptions of habits or symptoms. This information is used solely to provide the functionality of the tool you are using and is processed in real-time. We do not store this input data after your session is complete.
          </p>
          <p>
              <strong>b) Personally Identifiable Information (PII):</strong> We only collect PII when you voluntarily provide it to us. The only instance where we collect PII is when you contact us via our email address. This may include your name, email address, and any other information you choose to provide in your message.
          </p>
          <p>
              <strong>c) Usage Data & Cookies:</strong> Like most websites, we may use services like Google Analytics to collect anonymous usage data through cookies and similar tracking technologies to understand how our Service is used, to monitor its performance, and to improve user experience. This may include information such as your browser type, pages visited, and time spent on pages. This data is aggregated and cannot be used to identify you personally. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
          </p>

          <h2 className="font-headline">2. Use of Your Information</h2>
          <p>
              We use the information we collect for the following purposes:
          </p>
          <ul className="list-disc">
              <li><strong>To Provide and Maintain our Service:</strong> To operate our calculators, generate analyses, and provide the core functionality of the website.</li>
              <li><strong>To Provide AI-Powered Analyses:</strong> To process the data you input into our AI-powered tools and generate personalized, anonymous feedback.</li>
              <li><strong>To Communicate with You:</strong> To respond to your questions, feedback, or inquiries sent to our contact email address.</li>
              <li><strong>To Improve Our Service:</strong> To understand usage patterns with tools like Google Analytics, analyze the performance of our tools, and make improvements to the user experience.</li>
          </ul>

          <h2 className="font-headline">3. AI Data Processing</h2>
          <p>
              Our Service utilizes third-party generative artificial intelligence (AI) models (such as those provided by Google) to power some of our analytical tools. When you use these features, the anonymous, non-PII data you input (e.g., sleep habits, symptoms) is sent to these third-party providers for processing to generate your personalized analysis.
          </p>
          <ul className="list-disc">
              <li>We do not send any PII to these AI providers.</li>
              <li>We do not store your input data or the resulting AI-generated analysis on our servers after your request is completed.</li>
              <li>The processing of this data by our third-party AI provider is subject to their respective privacy policies.</li>
          </ul>

          <h2 className="font-headline">4. Information Sharing and Disclosure</h2>
          <p>
              We do not sell, trade, rent, or otherwise share your personal information with third parties for marketing purposes. We may disclose information under the following limited circumstances:
          </p>
          <ul className="list-disc">
              <li><strong>Service Providers:</strong> We may share non-personal, aggregated usage data with trusted third-party service providers who assist us in operating our website, such as hosting providers and analytics services (e.g., Google Analytics), under strict confidentiality agreements.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities (e.g., a court or a government agency).</li>
          </ul>

          <h2 className="font-headline">5. Advertising, Third-Party Links & Affiliate Disclosure</h2>
          <p>
              Our Service may contain links to other websites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
          </p>
          <p>
              <strong>a) Advertising:</strong> We may use third-party advertising companies, such as Google AdSense, to serve ads when you visit our Service. These companies may use information (not including your name, address, email address, or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.
          </p>
          <p>
            <strong>b) Affiliate Disclosure:</strong> This site may contain affiliate links, which means we may receive a small commission if you make a purchase through a link on our site. This comes at no additional cost to you and helps support the costs of running this free service. We only recommend products and services that we believe will add value to our readers.
          </p>


          <h2 className="font-headline">6. Data Security</h2>
          <p>
              We take the security of your data seriously and implement reasonable administrative and technical measures to protect it. However, please be aware that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
          </p>

          <h2 className="font-headline">7. Children's Privacy</h2>
          <p>
              Our Service provides tools that can be used by parents for their children, including newborns and infants. We do not knowingly collect any personally identifiable information from children. The information entered into our calculators (e.g., age group, sleep times) is anonymous. If you are a parent or guardian and you are aware that your child has provided us with PII without your consent, please <Link href="/contact">contact us</Link>.
          </p>

          <h2 className="font-headline">8. Changes to This Privacy Policy</h2>
          <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top. You are advised to review this Privacy Policy periodically for any changes.
          </p>

          <h2 className="font-headline">9. Contact Us</h2>
          <p>
              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:norababysleep@gmail.com">norababysleep@gmail.com</a>.
          </p>
        </div>
      </div>
    </>
  );
}
