import { SleepCalculator } from "@/components/sleep-calculator";
import { Calculator, Moon } from "lucide-react";

export default function SleepDebtCalculatorPage() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <div className="p-3 rounded-full bg-accent">
          <Calculator className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
          Sleep Debt Calculator
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Log your sleep, discover your sleep debt, and get personalized, AI-powered tips to reclaim your rest.
        </p>
      </div>

      <div className="container max-w-5xl mt-12">
        <SleepCalculator />
      </div>
    </div>
  );
}
