import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import JsonLd from "@/components/json-ld";
import calculatorLinks from '@/lib/calculator-links';
import { Bed, Calculator, Percent, Recycle, Clock, Timer, Baby, CalendarDays, ToyBrick, ClipboardList, Hourglass, TrendingUp, BatteryCharging, BrainCircuit, Sunrise, Plane, Coffee, Smartphone } from "lucide-react";
import React from "react";
import { SleepCalculatorDynamic } from "@/components/sleep-calculator-dynamic";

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
  "name": "Nora Baby Sleep — Evidence-Based Sleep Calculators & Guides",
  "description": "A comprehensive suite of free, evidence-based sleep calculators and educational guides for adults, children, and babies.",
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
          <SleepCalculatorDynamic />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">Understanding Your Sleep Debt</h2>
          
          <p>
            Welcome to the Sleep Debt Calculator, a foundational tool from Nora Baby Sleep designed to help you quantify one of the most critical metrics for your health and well-being: your sleep deficit. Sleep debt, also known as a sleep deficit, is the cumulative effect of not getting enough sleep. Think of it like a financial debt; every hour of sleep you miss is an hour you 'owe' your body. Over time, this debt can accumulate, leading to significant impacts on your physical, mental, and emotional health. This is especially crucial for parents and caregivers, whose sleep is often fragmented. By understanding your sleep debt, you can take proactive steps to 'repay' it and improve your overall wellness. This calculator is your first step towards better sleep hygiene. For a more granular view of your sleep patterns, consider using our <Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link> to analyze how much of your time in bed is spent in restful sleep, or the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to align your schedule with your body's natural rhythms.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            Our Sleep Debt Calculator uses a straightforward, evidence-based formula to determine your sleep deficit over a one-week period. It compares the amount of sleep you actually get against your recommended sleep target, which is personalized based on your selected age group according to guidelines from the American Academy of Sleep Medicine.
          </p>
          
          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Sleep Debt Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Age-Based Recommendations:</strong> Automatically sets your sleep target based on AASM guidelines for newborns, infants, adults, and more.</li>
            <li><strong>Personalized Sleep Target:</strong> Adjust your target within the recommended range to fit individual needs.</li>
            <li><strong>Weekly Data Visualization:</strong> A bar chart instantly shows you your daily sleep hours against your target, making it easy to spot patterns.</li>
            <li><strong>Personalized Sleep Tips:</strong> Enter your sleep habits to receive actionable advice to help you reduce your sleep debt.</li>
            <li><strong>Sleep Surplus/Deficit:</strong> The final calculation clearly states whether you have a sleep debt or a surplus for the week.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Select Your Age Group:</strong> Choose the appropriate age range from the dropdown menu to set the recommended sleep target.</li>
            <li><strong>Adjust Your Goal:</strong> Use the "Daily Sleep Target" slider to fine-tune the number of hours you or your child should ideally sleep per night.</li>
            <li><strong>Enter Your Schedule:</strong> For each day from Monday to Sunday, enter your typical "Bed Time" and "Wake Time" using the time input fields.</li>
            <li><strong>Describe Your Habits (Optional):</strong> For personalized advice, briefly describe your pre-sleep routine, sleep environment, or any issues you face in the "Describe Your Sleep Habits" text box.</li>
            <li><strong>Calculate:</strong> Click the "Calculate Sleep Debt" button.</li>
            <li><strong>View Your Results:</strong> The tool will display your total weekly sleep debt (or surplus), a chart visualizing your week's sleep, and an option to generate personalized tips.</li>
          </ol>
        </div>


        <div className="container max-w-6xl mt-24">
          <h2 className="mb-8 text-3xl font-bold text-center font-headline">Explore More Sleep Tools</h2>
        </div>

        <section className="container max-w-6xl mt-8" aria-labelledby="sleep-duration-tools-heading">
          <h3 id="sleep-duration-tools-heading" className="mb-8 text-2xl font-bold text-center text-muted-foreground">Sleep Duration & Quality</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sleepDurationTools.filter(tool => tool.href !== '/sleep-debt-calculator').map((tool) => (
              <section key={tool.href} aria-labelledby={`tool-title-${tool.href.slice(1)}`}>
                 <Link href={tool.href} className="flex" aria-label={`Learn more about the ${tool.title}`}>
                    <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                    <CardHeader className="items-center text-center">
                        <div className="p-3 mb-4 rounded-full bg-accent">
                        {iconMap[tool.icon]}
                        </div>
                        <CardTitle as="h2" id={`tool-title-${tool.href.slice(1)}`}>{tool.title}</CardTitle>
                        <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    </Card>
                </Link>
              </section>
            ))}
          </div>
        </section>

        <section className="container max-w-6xl mt-16" aria-labelledby="baby-sleep-tools-heading">
          <h3 id="baby-sleep-tools-heading" className="mb-8 text-2xl font-bold text-center text-muted-foreground">Baby &amp; Child Sleep</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {babySleepTools.map((tool) => (
             <section key={tool.href} aria-labelledby={`tool-title-${tool.href.slice(1)}`}>
                <Link href={tool.href} className="flex" aria-label={`Learn more about the ${tool.title}`}>
                    <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                    <CardHeader className="items-center text-center">
                        <div className="p-3 mb-4 rounded-full bg-accent">
                        {iconMap[tool.icon]}
                        </div>
                        <CardTitle as="h2" id={`tool-title-${tool.href.slice(1)}`}>{tool.title}</CardTitle>
                        <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    </Card>
                </Link>
             </section>
            ))}
          </div>
        </section>

        <section className="container max-w-6xl mt-16" aria-labelledby="recovery-tools-heading">
          <h3 id="recovery-tools-heading" className="mb-8 text-2xl font-bold text-center text-muted-foreground">Recovery, Performance & Health</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recoveryTools.map((tool) => (
             <section key={tool.href} aria-labelledby={`tool-title-${tool.href.slice(1)}`}>
              <Link href={tool.href} className="flex" aria-label={`Learn more about the ${tool.title}`}>
                <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                  <CardHeader className="items-center text-center">
                    <div className="p-3 mb-4 rounded-full bg-accent">
                      {iconMap[tool.icon]}
                    </div>
                    <CardTitle as="h2" id={`tool-title-${tool.href.slice(1)}`}>{tool.title}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
             </section>
            ))}
          </div>
        </section>

        <section className="container max-w-6xl mt-16" aria-labelledby="lifestyle-tools-heading">
          <h3 id="lifestyle-tools-heading" className="mb-8 text-2xl font-bold text-center text-muted-foreground">Lifestyle & Habit Integration</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lifestyleTools.map((tool) => (
              <section key={tool.href} aria-labelledby={`tool-title-${tool.href.slice(1)}`}>
                <Link href={tool.href} className="flex" aria-label={`Learn more about the ${tool.title}`}>
                    <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                    <CardHeader className="items-center text-center">
                        <div className="p-3 mb-4 rounded-full bg-accent">
                        {iconMap[tool.icon]}
                        </div>
                        <CardTitle as="h2" id={`tool-title-${tool.href.slice(1)}`}>{tool.title}</CardTitle>
                        <CardDescription>{tool.description}</CardDescription>
                    </CardHeader>
                    </Card>
                </Link>
              </section>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
