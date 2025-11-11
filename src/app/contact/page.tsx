import { Metadata } from 'next';
import { Mail, MessageSquare, Handshake, ThumbsUp, Bug, Lightbulb, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Contact Us — Nora Baby Sleep',
  description: 'Get in touch with the Nora Baby Sleep team. We welcome your feedback, questions, suggestions, and partnership inquiries.',
  alternates: {
    canonical: '/contact',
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
    "name": "Contact Us",
    "item": "https://norababysleep.store/contact"
  }]
};

const contactReasons = [
    { icon: <Lightbulb className="w-5 h-5 text-primary" />, text: "Feature suggestions" },
    { icon: <Handshake className="w-5 h-5 text-primary" />, text: "Sponsorship & partnerships" },
    { icon: <ThumbsUp className="w-5 h-5 text-primary" />, text: "Thanking us for our work" },
    { icon: <MessageSquare className="w-5 h-5 text-primary" />, text: "General feedback" },
    { icon: <Bug className="w-5 h-5 text-primary" />, text: "Reporting a malfunction" },
    { icon: <CheckCircle className="w-5 h-5 text-primary" />, text: "Content corrections or advice" },
]

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full min-h-[60vh] px-4 py-8 md:py-12 justify-center">
        <div className="container max-w-2xl text-center">
          <Card>
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-accent">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
              </div>
              <CardTitle className="text-3xl font-headline">Get in Touch</CardTitle>
              <CardDescription>
                We are passionate about creating the best possible resource for parents and we value your input. Please don't hesitate to reach out for any of the following reasons:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 text-left">
                  {contactReasons.map(reason => (
                      <div key={reason.text} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                          {reason.icon}
                          <span className="text-sm">{reason.text}</span>
                      </div>
                  ))}
              </div>

              <p className="text-lg">
                For all inquiries, please email us at:
              </p>
              <a href="mailto:norababysleep@gmail.com" className="inline-block px-4 py-2 mt-2 text-xl font-bold rounded-md bg-primary/10 text-primary hover:bg-primary/20">
                norababysleep@gmail.com
              </a>
              <p className="mt-4 text-muted-foreground">
                We are a small team, but we do our best to respond to all messages within 2-3 business days.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
