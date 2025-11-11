import { Calculator, Percent, Recycle, Clock, Timer, Bed } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const tools = [
  {
    title: "Sleep Debt Calculator",
    description: "Estimate your accumulated sleep deficit based on your weekly sleep.",
    href: "/sleep-debt-calculator",
    icon: <Calculator className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Efficiency Calculator",
    description: "Measures percentage of time asleep vs. time in bed.",
    href: "/sleep-efficiency-calculator",
    icon: <Percent className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Cycle Calculator",
    description: "Suggests optimal wake-up times based on 90-min sleep cycles.",
    href: "/sleep-cycle-calculator",
    icon: <Recycle className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Latency Calculator",
    description: "Estimates how long it takes to fall asleep.",
    href: "/sleep-latency-calculator",
    icon: <Timer className="w-8 h-8 text-primary" />,
  },
  {
    title: "Wake-Up Time Calculator",
    description: "Finds the best wake-up time for better rest.",
    href: "/wake-up-time-calculator",
    icon: <Clock className="w-8 h-8 text-primary" />,
  },
  {
    title: "Ideal Bedtime Calculator",
    description: "Suggests bedtime based on desired wake-up and age.",
    href: "/ideal-bedtime-calculator",
    icon: <Bed className="w-8 h-8 text-primary" />,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <div className="p-3 rounded-full bg-accent">
          <Bed className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
          Free Sleep Calculators & Trackers
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          Explore 20+ free tools to optimize your sleep, naps, and recovery. Understand your sleep debt, efficiency, and cycles to improve your overall wellness.
        </p>
      </div>

      <div className="container max-w-5xl mt-16">
        <h2 className="mb-8 text-3xl font-bold text-center font-headline">Sleep Duration & Quality</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.title} href={tool.href} className="flex">
              <Card className="flex flex-col w-full transition-transform duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="items-center text-center">
                  <div className="p-3 mb-4 rounded-full bg-accent">
                    {tool.icon}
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
  );
}
