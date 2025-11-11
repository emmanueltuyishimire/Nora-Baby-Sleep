import { Metadata } from 'next';
import { Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Contact Us — Nora Sleep Tools',
  description: 'Get in touch with the Nora Sleep Tools team. We welcome your feedback, questions, and suggestions.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center w-full min-h-[60vh] px-4 py-8 md:py-12 justify-center">
      <div className="container max-w-xl text-center">
        <Card>
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-accent">
                <Mail className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl font-headline">Contact Us</CardTitle>
            <CardDescription>
              We'd love to hear from you. Whether you have a question, feedback, or a partnership inquiry, please feel free to reach out.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg">
              For all inquiries, please email us at:
            </p>
            <a href="mailto:support@norababysleep.store" className="text-xl font-bold text-primary hover:underline">
              support@norababysleep.store
            </a>
            <p className="mt-4 text-muted-foreground">
              We do our best to respond to all messages within 2-3 business days.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
