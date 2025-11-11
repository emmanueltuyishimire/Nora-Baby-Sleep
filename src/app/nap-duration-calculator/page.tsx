import { BatteryCharging } from "lucide-react";

export default function NapDurationCalculatorPage() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container flex flex-col items-center gap-8 text-center">
        <div className="p-3 rounded-full bg-accent">
          <BatteryCharging className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
          Nap Duration Calculator
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Suggests best nap length (power nap vs full cycle). This tool is coming soon!
        </p>
      </div>

      <div className="container max-w-5xl mt-12">
        <div className="p-8 text-center border rounded-lg border-dashed">
          <p className="text-muted-foreground">Calculator coming soon...</p>
        </div>
      </div>
    </div>
  );
}
