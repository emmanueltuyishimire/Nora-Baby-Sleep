import { Recycle } from "lucide-react";
import Link from "next/link";
import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SleepCycleCalculator } from "@/components/sleep-cycle-calculator";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Sleep Cycle Calculator — Pinpoint Your Ideal Wake-Up Time",
  description: "Calculate the best time to wake up or go to bed based on natural 90-minute sleep cycles. Avoid grogginess by aligning your alarm with your body's rhythm.",
  alternates: {
    canonical: '/sleep-cycle-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Sleep Cycle Calculator",
  "description": "Calculates optimal bedtimes or wake-up times based on natural 90-minute sleep cycles to help users wake up feeling refreshed.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/sleep-cycle-calculator",
  "featureList": [
    "Calculates ideal wake-up time from bedtime",
    "Calculates ideal bedtime from wake-up time",
    "Based on 90-minute sleep cycle theory",
    "Accounts for average sleep latency",
    "Provides multiple suggestions for flexibility"
  ],
  "screenshot": "https://norababysleep.store/og-image.png"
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
    "name": "Sleep Cycle Calculator",
    "item": "https://norababysleep.store/sleep-cycle-calculator"
  }]
};

export default function SleepCycleCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Recycle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Sleep Cycle Calculator — Pinpoint Your Ideal Wake-Up Time
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Wake up feeling refreshed by aligning your alarm with your body’s natural sleep patterns. This calculator helps you determine the best time to go to bed or wake up by accounting for 90-minute sleep cycles, helping you avoid that groggy feeling caused by interrupting deep sleep.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <SleepCycleCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">The Science of Sleep Cycles</h2>
          
          <p>
            Welcome to the Sleep Cycle Calculator, a tool designed to help you harness the power of your body's natural sleep rhythms for a more restorative rest. Have you ever slept for eight hours and woken up feeling exhausted? The reason often lies not in the quantity of sleep, but in the quality and timing. Sleep is not a monolithic state; it’s a dynamic process that progresses through several repeating cycles, each lasting approximately 90 minutes. Waking up in the middle of a deep sleep stage can leave you feeling groggy and disoriented—a phenomenon known as sleep inertia. This calculator helps you avoid that by identifying the optimal moments to wake up: the brief, lighter stages of sleep at the end of each cycle. By scheduling your sleep around these natural rhythms, you can significantly improve how you feel upon waking. This tool works in tandem with our <Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link> to give you a complete picture of your sleep quality.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Sleep Cycle Calculator uses established principles of sleep science to reverse-engineer your ideal sleep schedule. The core logic is based on two key factors: the average duration of a human sleep cycle and the average time it takes to fall asleep (known as sleep latency). It is now enhanced with age-specific recommendations to ensure the suggested sleep duration aligns with clinical guidelines.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Age Group:</strong> Select the age group to tailor the number of recommended sleep cycles to clinical guidelines.</li>
            <li><strong>Calculation Goal:</strong> You can choose whether you want to find the best time to wake up or the best time to go to bed.</li>
            <li><strong>Bedtime or Wake-Up Time:</strong> Based on your goal, you will input either your desired bedtime or your target wake-up time.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator assumes that the average person takes about <strong>15 minutes</strong> to fall asleep and that each sleep cycle lasts approximately <strong>90 minutes</strong>. The tool then calculates several optimal times by adding or subtracting multiples of these 90-minute cycles, personalized for the selected age group.
          </p>
          <p>When calculating wake-up times:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Optimal Wake-Up Time = Bedtime + 15 mins (Sleep Latency) + (90 mins × N)
            </code>
          </pre>
          <p>
            Where 'N' is the number of recommended sleep cycles for the age group (e.g., 5-6 for adults, 6-7 for school-age children).
          </p>
          <p>When calculating bedtimes:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Optimal Bedtime = Wake-Up Time − 15 mins (Sleep Latency) − (90 mins × N)
            </code>
          </pre>
          <p>
            This method ensures your alarm is scheduled to go off at the end of a cycle, during a lighter stage of sleep, making the process of waking up feel much more natural and less jarring. While 15 minutes is an average for sleep latency, you can adjust this if you know it typically takes you longer or shorter to fall asleep, using a tool like our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link>.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Sleep Cycle Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Age-Specific Recommendations:</strong> Automatically suggests the optimal number of sleep cycles based on guidelines for newborns, infants, adults, and more.</li>
            <li><strong>Dual Calculation Mode:</strong> Choose to either calculate your ideal wake-up time from your bedtime or find the best bedtime based on your desired wake-up time.</li>
            <li><strong>Multiple Suggestions:</strong> The tool provides several optimal times, corresponding to different numbers of sleep cycles, giving you flexibility.</li>
            <li><strong>Based on Sleep Science:</strong> The calculations are grounded in the well-established 90-minute sleep cycle theory and account for average sleep latency.</li>
            <li><strong>Actionable Results:</strong> Instantly see a list of times, so you can set your alarm with confidence.</li>
            <li><strong>Mobile-Friendly Design:</strong> Plan your sleep on the go, from any device.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Select Your Age Group:</strong> Choose the appropriate age range from the dropdown menu to tailor the recommendations.</li>
            <li><strong>Select Your Goal:</strong> At the top of the calculator, choose either "I want to go to bed at..." or "I need to wake up at...".</li>
            <li><strong>Input Your Time:</strong> Use the time selector to set either the time you plan to go to bed or the time you need to wake up.</li>
            <li><strong>Calculate:</strong> Click the "Calculate" button.</li>
            <li><strong>View Your Results:</strong> The calculator will display a list of optimal times based on the recommended number of sleep cycles for the selected age group.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The Early Riser (Adult)</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> An adult needs to wake up at <strong>6:30 AM</strong> for work and wants to know the best time to go to bed.</p>
              <p><strong>Inputs:</strong> Age Group = "Adults (26–64 years)", Goal = "I need to wake up at", Time = 06:30.</p>
              <p><strong>Calculation & Results:</strong> The calculator works backward from 6:30 AM, targeting 5-6 sleep cycles (7.5-9 hours).
              </p>
              <ul className="pl-6 list-disc">
                  <li>For 6 cycles (9 hours of sleep): Go to bed at <strong>9:15 PM</strong>.</li>
                  <li>For 5 cycles (7.5 hours of sleep): Go to bed at <strong>10:45 PM</strong>.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Teenager's Schedule</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A teenager plans to go to bed around <strong>11:00 PM</strong> and wants to know when to set their alarm to feel refreshed for school.</p>
              <p><strong>Inputs:</strong> Age Group = "Teenagers (14–17 years)", Goal = "I want to go to bed at", Time = 23:00.</p>
              <p><strong>Calculation & Results:</strong> The calculator adds 15 minutes for sleep latency, then targets 5-6 cycles (8-10 hours).
              </p>
              <ul className="pl-6 list-disc">
                  <li>For 6 cycles (9 hours of sleep): Wake up at <strong>8:15 AM</strong>.</li>
                  <li>For 5 cycles (7.5 hours of sleep): Wake up at <strong>6:45 AM</strong>.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: The Parent Planning a Full Night's Rest</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a toddler knows their child will likely sleep through the night. They want to get 8 hours of recommended sleep and need to wake up at <strong>7:00 AM</strong>.</p>
              <p><strong>Inputs:</strong> Age Group = "Adults (26–64 years)", Goal = "I need to wake up at", Time = 07:00.</p>
              <p><strong>Calculation & Results:</strong> The tool suggests aiming for 5 sleep cycles (7.5 hours) or 6 cycles (9 hours). To get close to 8 hours, the user chooses 5 cycles.</p>
              <ul className="pl-6 list-disc">
                  <li>Recommended Bedtime for 5 cycles: <strong>11:15 PM</strong>. (This gives them 7.5 hours of sleep, which is within the 7-9 hour recommendation for adults).</li>
              </ul>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Sleep Cycle Calculator is a practical tool for anyone looking to optimize their daily energy levels. For students, it can be a game-changer during exam periods. Instead of just studying late, they can plan a bedtime that ensures they wake up alert and ready for their tests. For professionals with demanding schedules, using this calculator can mean the difference between a productive morning and a struggle to focus. By syncing their alarm with their sleep cycles, they can maximize the cognitive benefits of their sleep.
          </p>
          <p className="mt-4">
            For parents, this tool is invaluable. When you finally get a chance for a full night of uninterrupted sleep, you want to make it count. By using this calculator, you can ensure that the precious hours you get are as restorative as possible. It can also be used for older children and teenagers to help them establish healthy sleep habits. Teaching them about sleep cycles can empower them to take control of their own schedules and understand why a consistent bedtime, as suggested by our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link>, is so important for their academic performance and mood.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Quick Hacks & Tips</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Problem</TableHead>
                <TableHead>Solution</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell><strong>You're a shift worker with an unusual schedule.</strong></TableCell>
                <TableCell>You can still use sleep cycles. If you only have a 6-hour window to sleep, calculate backward from your wake-up time to find a bedtime that gives you four 90-minute cycles (6 hours).</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Your baby wakes you up, disrupting your cycles.</strong></TableCell>
                <TableCell>When you get back to bed, consider your next wake-up time. If it's less than 90 minutes away, it might be better to stay up. If you have more time, aim to wake up at the end of the next full cycle.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You need a quick nap.</strong></TableCell>
                <TableCell>For a power nap, aim for 20-30 minutes. To complete a full sleep cycle, aim for 90 minutes. Avoid napping for an hour, as you'll wake up from deep sleep. Use our <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> for this.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Common Mistakes & How to Avoid Them</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mistake</TableHead>
                <TableHead>Why It Happens</TableHead>
                <TableHead>Correction</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Not Accounting for Sleep Latency</TableCell>
                <TableCell>Users calculate cycles from the moment they get into bed, not from when they fall asleep.</TableCell>
                <TableCell>The calculator automatically adds 15 minutes for sleep latency. If you take longer to fall asleep, try to go to bed earlier or use our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> for a more precise measure.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ignoring Individual Differences</TableCell>
                <TableCell>The 90-minute cycle is an average; some people may have slightly shorter or longer cycles.</TableCell>
                <TableCell>Use the calculator as a starting point. Pay attention to how you feel after a week and adjust your bedtime or wake-up time by 10-15 minutes to see if it makes a difference.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Striving for Perfection</TableCell>
                <TableCell>Becoming stressed about hitting the exact bedtime every single night.</TableCell>
                <TableCell>Consistency is key, but life happens. Use the calculator to establish a routine, but don't worry if you're off by a few minutes. The goal is to get closer to your natural rhythm over time.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
            To maximize the benefits of this tool, consider it a guide, not a rigid rule. Use it to build a consistent sleep-wake schedule, which is one of the most effective ways to improve sleep quality for all ages. Another pro tip is to create a relaxing "wind-down" routine for the 30-60 minutes before your calculated bedtime. This can help reduce your sleep latency, making the calculator's predictions even more accurate. For those with highly variable schedules, like shift workers or new parents, even aiming for a multiple of 90 minutes for a long nap can be beneficial—use the <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> to optimize this. Finally, pay attention to your body's signals. If you consistently feel great waking up at 7.5 hours, that's likely your sweet spot.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>How accurate is the 90-minute sleep cycle?</AccordionTrigger>
              <AccordionContent>
                The 90-minute cycle is a well-established average, but individual cycles can range from 70 to 120 minutes. This calculator provides an excellent starting point. Pay attention to how you feel and adjust your schedule as needed to find your personal rhythm.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What if it takes me longer than 15 minutes to fall asleep?</AccordionTrigger>
              <AccordionContent>
                The calculator uses a 15-minute average for sleep latency. If you know it takes you longer, you should go to bed earlier than the suggested time. Our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> can help you get a more accurate estimate of your personal sleep latency.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Does this calculator work for naps?</AccordionTrigger>
              <AccordionContent>
                This tool is optimized for overnight sleep. For naps, you'll want to aim for different durations to avoid grogginess. A 20-minute power nap or a full 90-minute cycle are often best. Check out our dedicated <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> for specific recommendations.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Why do I still feel tired even after getting the "right" amount of sleep?</AccordionTrigger>
              <AccordionContent>
                Feeling tired can be due to many factors, including low <Link href="/sleep-efficiency-calculator">sleep efficiency</Link> (e.g., frequent awakenings), stress, or diet. This calculator focuses on timing. If you're still tired, you may want to look at your overall sleep hygiene or calculate your <Link href="/sleep-debt-calculator">sleep debt</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Can I use this for my baby or toddler?</AccordionTrigger>
              <AccordionContent>
                Yes, this calculator is now designed for all age groups. Children's sleep cycles are shorter (around 45-60 minutes), but this tool approximates by recommending a higher number of 90-minute cycles to meet their total sleep needs. For detailed scheduling, our <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link> is a more appropriate tool.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>How is this different from the Ideal Bedtime Calculator?</AccordionTrigger>
              <AccordionContent>
                  They are two sides of the same coin. The <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> starts with your (often inflexible) wake-up time to find your ideal bedtime. This Sleep Cycle Calculator can do that, but it can also start with your bedtime to find an ideal wake-up time, offering more flexibility in planning.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>Why does the calculator suggest multiple times?</AccordionTrigger>
              <AccordionContent>
                  It provides options based on completing a different number of sleep cycles (e.g., 5 vs. 6 cycles). This gives you flexibility. A shorter night with 5 full cycles (7.5 hours) is often more restorative than a longer, interrupted night of 8 hours.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>What is sleep inertia?</AccordionTrigger>
              <AccordionContent>
                  Sleep inertia is the groggy, disoriented feeling you get when you're woken up abruptly from deep, slow-wave sleep. This calculator helps you avoid it by aligning your alarm with the end of a sleep cycle, when you're in a much lighter stage of sleep.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>Does this tool account for sleep disorders like sleep apnea?</AccordionTrigger>
              <AccordionContent>
                  No. This is a sleep optimization tool, not a medical device. If you have a sleep disorder like sleep apnea, your sleep cycles and quality will be disrupted in ways this calculator cannot account for. Please consult a healthcare professional for diagnosis and treatment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>Should I use this every single day?</AccordionTrigger>
              <AccordionContent>
                  The greatest benefit comes from consistency. Using it to establish a regular sleep-wake schedule helps stabilize your body's internal clock, or <Link href="/circadian-rhythm-calculator">circadian rhythm</Link>, which improves sleep quality over time.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools & Articles</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                          <li><Link href="/wake-up-time-calculator">Wake-Up Time Calculator</Link></li>
                          <li><Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link></li>
                          <li><Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>The Science Behind Sleep Cycles</li>
                          <li>How to Improve Your Sleep Quality</li>
                          <li>Understanding Sleep Inertia: Why You Feel Groggy in the Morning</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
