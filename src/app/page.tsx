import { Bed, Calculator, Moon } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const tools = [
  {
    title: "Sleep Debt Calculator",
    description: "Estimate your accumulated sleep deficit based on your weekly sleep.",
    href: "/sleep-debt-calculator",
    icon: <Calculator className="w-8 h-8 text-primary" />,
  },
  // Add more tools here as they are built
];

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <div className="p-3 rounded-full bg-accent">
          <Moon className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
          Optimize Your Sleep & Recovery
        </h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          Explore our suite of free tools to understand your sleep patterns, improve your habits, and enhance your overall well-being.
        </p>
      </div>

      <div className="container max-w-5xl mt-16">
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
