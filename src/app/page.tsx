import { Calculator, Percent, Recycle, Clock, Timer, Bed, Baby, CalendarDays, ToyBrick, ClipboardList, Hourglass, TrendingUp, BatteryCharging, BrainCircuit, Sunrise, Plane, Coffee, Smartphone, TrendingDown, Eye, HelpCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const sleepDurationTools = [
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

const babySleepTools = [
    {
        title: "Baby Nap Calculator",
        description: "Suggests nap duration and timing by age.",
        href: "/baby-nap-calculator",
        icon: <Baby className="w-8 h-8 text-primary" />,
    },
    {
        title: "Baby Sleep Schedule Calculator",
        description: "Generates daily sleep-wake routines.",
        href: "/baby-sleep-schedule-calculator",
        icon: <CalendarDays className="w-8 h-8 text-primary" />,
    },
    {
        title: "Toddler Sleep Calculator",
        description: "Calculates total daily sleep for toddlers.",
        href: "/toddler-sleep-calculator",
        icon: <ToyBrick className="w-8 h-8 text-primary" />,
    },
    {
        title: "Newborn Sleep Tracker Calculator",
        description: "Logs total daily sleep time for newborns.",
        href: "/newborn-sleep-tracker",
        icon: <ClipboardList className="w-8 h-8 text-primary" />,
    },
    {
        title: "Bedtime by Age Calculator",
        description: "Recommends ideal bedtime for infants to teens.",
        href: "/bedtime-by-age-calculator",
        icon: <Hourglass className="w-8 h-8 text-primary" />,
    },
];

const recoveryTools = [
  {
    title: "Sleep Recovery Calculator",
    description: "Shows how many nights to recover from sleep loss.",
    href: "/sleep-recovery-calculator",
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
  },
  {
    title: "Nap Duration Calculator",
    description: "Suggests best nap length (power nap vs full cycle).",
    href: "/nap-duration-calculator",
    icon: <BatteryCharging className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Deprivation Impact Calculator",
    description: "Estimates cognitive or mood loss from poor sleep.",
    href: "/sleep-deprivation-impact-calculator",
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
  },
  {
    title: "Circadian Rhythm Calculator",
    description: "Suggests ideal bedtime based on chronotype.",
    href: "/circadian-rhythm-calculator",
    icon: <Sunrise className="w-8 h-8 text-primary" />,
  },
  {
    title: "Jet Lag Recovery Calculator",
    description: "Estimates adjustment time for new time zones.",
    href: "/jet-lag-recovery-calculator",
    icon: <Plane className="w-8 h-8 text-primary" />,
  },
];

const lifestyleTools = [
  {
    title: "Caffeine Cutoff Calculator",
    description: "Suggests last safe time to consume caffeine.",
    href: "/caffeine-cutoff-calculator",
    icon: <Coffee className="w-8 h-8 text-primary" />,
  },
  {
    title: "Screen Time Sleep Impact Calculator",
    description: "Estimates sleep loss from device usage.",
    href: "/screen-time-sleep-impact-calculator",
    icon: <Smartphone className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Productivity Loss Calculator",
    description: "Measures work efficiency loss due to sleep deprivation.",
    href: "/sleep-productivity-loss-calculator",
    icon: <TrendingDown className="w-8 h-8 text-primary" />,
  },
  {
    title: "Blue Light Exposure Calculator",
    description: "Estimates sleep disruption from screen/LED exposure.",
    href: "/blue-light-exposure-calculator",
    icon: <Eye className="w-8 h-8 text-primary" />,
  },
  {
    title: "Sleep Chronotype Quiz Calculator",
    description: "Identifies if user is night owl or early bird.",
    href: "/sleep-chronotype-quiz-calculator",
    icon: <HelpCircle className="w-8 h-8 text-primary" />,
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
          {sleepDurationTools.map((tool) => (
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

      <div className="container max-w-5xl mt-16">
        <h2 className="mb-8 text-3xl font-bold text-center font-headline">Baby &amp; Child Sleep</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {babySleepTools.map((tool) => (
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

      <div className="container max-w-5xl mt-16">
        <h2 className="mb-8 text-3xl font-bold text-center font-headline">Recovery, Performance & Health</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recoveryTools.map((tool) => (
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

      <div className="container max-w-5xl mt-16">
        <h2 className="mb-8 text-3xl font-bold text-center font-headline">Lifestyle & Habit Integration</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lifestyleTools.map((tool) => (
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
