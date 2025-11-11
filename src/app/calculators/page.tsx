import Link from 'next/link';
import { Metadata } from 'next';
import calculatorLinks from '@/lib/calculator-links';
import JsonLd from '@/components/json-ld';
import { Calculator } from 'lucide-react';
import React from 'react';

export const metadata: Metadata = {
  title: 'All Sleep Calculators — Nora Baby Sleep',
  description: 'Browse our complete library of free, evidence-based sleep calculators for adults, children, and babies. Find the right tool to improve your sleep health today.',
  alternates: {
    canonical: '/calculators',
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
    "name": "Sleep Calculators",
    "item": "https://norababysleep.store/calculators"
  }]
};

export default function CalculatorsPage() {
    const { sleepDurationTools, babySleepTools, recoveryTools, lifestyleTools } = calculatorLinks;

    const toolCategories = [
        { title: 'Sleep Duration & Quality', tools: sleepDurationTools },
        { title: 'Baby & Child Sleep', tools: babySleepTools },
        { title: 'Recovery, Performance & Health', tools: recoveryTools },
        { title: 'Lifestyle & Habit Integration', tools: lifestyleTools },
    ];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
            <div className="p-3 rounded-full bg-accent">
                <Calculator className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
                Sleep Calculator Library
            </h1>
            <p className="max-w-3xl text-lg text-muted-foreground">
                Browse our complete suite of evidence-based sleep tools. Whether you're a new parent, a busy professional, or simply looking to improve your well-being, we have a calculator to help you understand and optimize your rest.
            </p>
        </div>

        <div className="container max-w-3xl mt-16 prose prose-lg">
            {toolCategories.map(category => (
                <div key={category.title} className="mb-12 last:mb-0">
                    <h2 className="text-2xl font-bold text-center font-headline">{category.title}</h2>
                    <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-center list-none p-0 md:grid-cols-2">
                        {category.tools.map((tool) => (
                           <li key={tool.title} className="p-0">
                             <Link href={tool.href} className="text-lg transition-colors hover:text-primary">
                               {tool.title}
                             </Link>
                           </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
      </div>
    </>
  );
}
