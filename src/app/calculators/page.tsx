import Link from 'next/link';
import { Metadata } from 'next';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import calculatorLinks from '@/lib/calculator-links';
import JsonLd from '@/components/json-ld';
import { Calculator, Percent, Recycle, Clock, Timer, Bed, Baby, CalendarDays, ToyBrick, ClipboardList, Hourglass, TrendingUp, BatteryCharging, BrainCircuit, Sunrise, Plane, Coffee, Smartphone } from 'lucide-react';
import React from 'react';

const iconMap: { [key: string]: React.ReactNode } = {
    Calculator: <Calculator className="w-8 h-8 text-primary" />,
    Percent: <Percent className="w-8 h-8 text-primary" />,
    Recycle: <Recycle className="w-8 h-8 text-primary" />,
    Clock: <Clock className="w-8 h-8 text-primary" />,
    Timer: <Timer className="w-8 h-8 text-primary" />,
    Bed: <Bed className="w-8 h-8 text-primary" />,
    Baby: <Baby className="w-8 h-8 text-primary" />,
    CalendarDays: <CalendarDays className="w-8 h-8 text-primary" />,
    ToyBrick: <ToyBrick className="w-8 h-8 text-primary" />,
    ClipboardList: <ClipboardList className="w-8 h-8 text-primary" />,
    Hourglass: <Hourglass className="w-8 h-8 text-primary" />,
    TrendingUp: <TrendingUp className="w-8 h-8 text-primary" />,
    BatteryCharging: <BatteryCharging className="w-8 h-8 text-primary" />,
    BrainCircuit: <BrainCircuit className="w-8 h-8 text-primary" />,
    Sunrise: <Sunrise className="w-8 h-8 text-primary" />,
    Plane: <Plane className="w-8 h-8 text-primary" />,
    Coffee: <Coffee className="w-8 h-8 text-primary" />,
    Smartphone: <Smartphone className="w-8 h-8 text-primary" />,
};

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

        <div className="container max-w-6xl mt-16 space-y-16">
            {toolCategories.map(category => (
                <div key={category.title}>
                    <h2 className="mb-8 text-3xl font-bold text-center font-headline">{category.title}</h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {category.tools.map((tool) => (
                        <Link key={tool.title} href={tool.href} className="flex">
                            <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                            <CardHeader className="items-center text-center">
                                <div className="p-3 mb-4 rounded-full bg-accent">
                                {iconMap[tool.icon]}
                                </div>
                                <CardTitle>{tool.title}</CardTitle>
                                <CardDescription>{tool.description}</CardDescription>
                            </CardHeader>
                            </Card>
                        </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </>
  );
}
