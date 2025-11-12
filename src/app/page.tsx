import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SleepCalculator } from "@/components/sleep-calculator";
import JsonLd from "@/components/json-ld";
import calculatorLinks from '@/lib/calculator-links';
import { Bed, Calculator, Percent, Recycle, Clock, Timer, Baby, CalendarDays, ToyBrick, ClipboardList, Hourglass, TrendingUp, BatteryCharging, BrainCircuit, Sunrise, Plane, Coffee, Smartphone } from "lucide-react";
import React from "react";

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

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Nora Baby Sleep — AI-Powered Sleep Calculators & Guides",
  "description": "A comprehensive suite of free, evidence-based sleep calculators and AI-driven educational guides for adults, children, and babies.",
  "url": "https://norababysleep.store",
  "mainEntity": {
    "@type": "ItemList",
    "name": "Sleep Calculators",
    "description": "A collection of online tools to calculate and analyze various aspects of sleep.",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Sleep Debt Calculator", "url": "https://norababysleep.store/sleep-debt-calculator" },
      { "@type": "ListItem", "position": 2, "name": "Sleep Efficiency Calculator", "url": "https://norababysleep.store/sleep-efficiency-calculator" },
      { "@type": "ListItem", "position": 3, "name": "Sleep Cycle Calculator", "url": "https://norababysleep.store/sleep-cycle-calculator" },
      { "@type": "ListItem", "position": 4, "name": "Baby Nap Calculator", "url": "https://norababysleep.store/baby-nap-calculator" }
    ]
  }
};

export default function Home() {
  const { sleepDurationTools, babySleepTools, recoveryTools, lifestyleTools } = calculatorLinks;
  
  return (
    <>
      <JsonLd data={webPageSchema} />
      <div className="flex flex-col items-center w-full px-4 py-12 md:py-16">
        <div className="container flex flex-col items-center gap-6 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Bed className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl font-headline">
            Evidence-Based Sleep Calculators & Guides
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Explore a complete suite of free, science-backed sleep calculators and insightful guides. Take control of your rest, from understanding your sleep debt to optimizing your family's schedule.
          </p>
        </div>

        <div className="container max-w-5xl mt-16">
          <SleepCalculator />
        </div>

        <div className="container max-w-6xl mt-16">
          <h2 className="mb-8 text-3xl font-bold text-center font-headline">Explore More Sleep Tools</h2>
        </div>

        <div className="container max-w-6xl mt-8">
          <h3 className="mb-8 text-2xl font-bold text-center text-muted-foreground">Sleep Duration & Quality</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sleepDurationTools.map((tool) => (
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

        <div className="container max-w-6xl mt-16">
          <h3 className="mb-8 text-2xl font-bold text-center text-muted-foreground">Baby &amp; Child Sleep</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {babySleepTools.map((tool) => (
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

        <div className="container max-w-6xl mt-16">
          <h3 className="mb-8 text-2xl font-bold text-center text-muted-foreground">Recovery, Performance & Health</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recoveryTools.map((tool) => (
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

        <div className="container max-w-6xl mt-16">
          <h3 className="mb-8 text-2xl font-bold text-center text-muted-foreground">Lifestyle & Habit Integration</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lifestyleTools.map((tool) => (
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
      </div>
    </>
  );
}
