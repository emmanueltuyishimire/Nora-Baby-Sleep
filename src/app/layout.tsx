import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ThemeProvider } from '@/components/theme-provider';
import JsonLd from '@/components/json-ld';
import { Lora, Inter } from 'next/font/google';

const lora = Lora({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lora',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://norababysleep.store'),
  title: 'Nora Baby Sleep — Evidence-Based Sleep Calculators & Guides',
  description: 'Explore a complete suite of evidence-based sleep calculators and insightful guides. From sleep debt to baby nap schedules, get the tools you need to improve your rest.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Nora Baby Sleep",
  "url": "https://norababysleep.store",
  "logo": "https://norababysleep.store/logo.png",
  "sameAs": []
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Nora Baby Sleep",
  "url": "https://norababysleep.store",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://norababysleep.store?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-1R5LLLK9Y1"></Script>
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-1R5LLLK9Y1');
          `}
        </Script>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className={cn('font-body antialiased min-h-screen bg-background text-foreground', inter.variable, lora.variable)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow w-full">
              <div className="container grid grid-cols-12 gap-8 mx-auto">
                <aside className="hidden col-span-2 py-8 xl:block" role="complementary" aria-label="Left advertisement space">
                  <div className="sticky top-20 flex flex-col items-center justify-center h-[600px] bg-muted/50 border rounded-lg">
                     <p className="text-sm text-muted-foreground">Ad Space</p>
                  </div>
                </aside>
                <main className="col-span-12 xl:col-span-8">
                  {children}
                </main>
                 <aside className="hidden col-span-2 py-8 xl:block" role="complementary" aria-label="Right advertisement space">
                  <div className="sticky top-20 flex flex-col items-center justify-center h-[600px] bg-muted/50 border rounded-lg">
                     <p className="text-sm text-muted-foreground">Ad Space</p>
                  </div>
                </aside>
              </div>
            </div>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
