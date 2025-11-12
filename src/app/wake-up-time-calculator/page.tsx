import { Clock } from "lucide-react";
import Link from "next/link";
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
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
import JsonLd from "@/components/json-ld";
import { Skeleton } from "@/components/ui/skeleton";

const WakeUpTimeCalculator = dynamic(
  () => import('@/components/wake-up-time-calculator').then(mod => mod.WakeUpTimeCalculator),
  { 
    ssr: false,
    loading: () => (
       <Card>
            <CardHeader>
                <CardTitle>Plan Your Morning</CardTitle>
                <CardDescription>Enter your age and planned bedtime to find the best times to wake up.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                 <div className="flex justify-center">
                    <Skeleton className="h-11 w-56" />
                </div>
            </CardContent>
        </Card>
    )
  }
);


export const metadata: Metadata = {
  title: "Wake-Up Time Calculator — Find Your Perfect Wake-Up Time",
  description: "Calculate the best time to wake up to feel refreshed and energized. Our tool uses sleep cycles to help you avoid grogginess and start your day right.",
  alternates: {
    canonical: '/wake-up-time-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Wake-Up Time Calculator",
  "description": "Calculates the best times to wake up based on a user's bedtime and natural 90-minute sleep cycles, helping to avoid sleep inertia.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/wake-up-time-calculator",
  "featureList": [
    "Age-specific sleep cycle recommendations",
    "Calculates multiple optimal wake-up times from a set bedtime",
    "Based on 90-minute sleep cycle theory",
    "Accounts for average sleep latency"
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
    "name": "Wake-Up Time Calculator",
    "item": "https://norababysleep.store/wake-up-time-calculator"
  }]
};

export default function WakeUpTimeCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Clock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Wake-Up Time Calculator — Find Your Perfect Wake-Up Time
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Tired of waking up feeling groggy? This calculator helps you align your alarm with your natural sleep cycles to ensure you start your day feeling refreshed and energized. Enter your bedtime to find your optimal wake-up times.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <WakeUpTimeCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">The Secret to a Better Morning: Decoding Sleep Cycles</h2>
          
          <p>
            Have you ever gotten a full eight hours of sleep but still woken up feeling like you barely slept at all? This frustrating feeling, known as <strong>sleep inertia</strong>, is the universal pain point that our Wake-Up Time Calculator is designed to solve. The secret to waking up refreshed isn’t just about <strong>how long</strong> you sleep, but <strong>when</strong> you wake up. Your sleep is composed of repeating 90-minute cycles, and waking up in the middle of a deep sleep phase can ruin your morning, leaving you groggy, irritable, and reaching for caffeine. This calculator helps you pinpoint the end of a sleep cycle, allowing you to wake up during a lighter stage of sleep. By doing so, you can dramatically reduce morning grogginess and improve your mood and cognitive function throughout the day. This tool works hand-in-hand with our <Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link> to give you full control over your sleep schedule and help you conquer your day from the moment you open your eyes.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Wake-Up Time Calculator uses a scientifically-backed model to determine your optimal wake-up times. The logic is grounded in the structure of human sleep cycles and the average time it takes for a person to fall asleep. By understanding these two components, the calculator can project the ideal moments for your alarm to go off. It's designed to be a practical tool for anyone, from a parent trying to maximize a short window of sleep to a student planning their study schedule.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Age Group:</strong> This is a critical input. Sleep needs and the recommended number of sleep cycles change significantly throughout our lives. Selecting the correct age group—from "Newborn" to "Older Adult"—allows the calculator to align its suggestions with guidelines from the American Academy of Sleep Medicine. For example, a teenager needs more sleep cycles than a senior citizen, and the calculator adjusts accordingly.</li>
            <li><strong>Bedtime:</strong> This is the time you plan to go to bed or turn out the lights with the intention of sleeping. This serves as the starting point for all calculations.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator's core formula is built on two constants derived from sleep science research:
          </p>
          <ul className="pl-6 list-disc">
              <li>An average <strong>sleep latency of 15 minutes</strong> (the time it takes a healthy sleeper to fall asleep).</li>
              <li>An average <strong>sleep cycle length of 90 minutes</strong>.</li>
          </ul>
          <p>The tool first adds the 15-minute sleep latency to your specified bedtime to estimate when you'll actually fall asleep. This is a crucial step often overlooked in manual calculations. From this estimated sleep onset time, it then calculates the end of each subsequent 90-minute cycle.</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Optimal Wake-Up Time = Bedtime + 15 mins (Sleep Latency) + (90 mins × N)
            </code>
          </pre>
          <p>
            In this formula, 'N' represents the number of sleep cycles. The calculator provides several options based on the recommended number of cycles for your selected age group. For an adult, it will calculate wake-up times for 5 and 6 cycles (corresponding to 7.5 and 9 hours of sleep). This method ensures you’re waking up during a period of light sleep, making the experience much smoother and less jarring. If you know it takes you longer to fall asleep, you can get a more precise measurement using our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> and mentally adjust your bedtime.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Age-Specific Recommendations:</strong> Tailors the number of suggested sleep cycles to your age group, from newborn to older adult, based on clinical guidelines.</li>
            <li><strong>Multiple Wake-Up Options:</strong> Provides several optimal wake-up times, giving you the flexibility to choose based on your schedule and how much sleep you need.</li>
            <li><strong>Based on Sleep Science:</strong> Grounded in the 90-minute sleep cycle theory and accounts for average sleep latency to improve accuracy.</li>
            <li><strong>Instant, Actionable Results:</strong> See a list of precise times so you can set your alarm with confidence, eliminating guesswork.</li>
            <li><strong>Mobile-First Design:</strong> Easy to use on any device, whether you're at home planning your week or on the go.</li>
            <li><strong>Integrated Sleep Planning:</strong> Works seamlessly with our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> for comprehensive, bidirectional sleep scheduling.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Select Your Age Group:</strong> Choose the appropriate age range from the dropdown menu to load the correct recommendations.</li>
            <li><strong>Input Your Bedtime:</strong> Use the time selector to set the time you plan to go to bed.</li>
            <li><strong>Calculate:</strong> Click the "Calculate Wake-Up Times" button.</li>
            <li><strong>View Your Results:</strong> The calculator will display a list of optimal wake-up times, each corresponding to a different number of completed sleep cycles. Choose the one that best fits your morning schedule.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The Student with an Early Class</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A young adult goes to bed at <strong>11:30 PM</strong> and wants to know when to wake up to be alert for a morning lecture.</p>
              <p><strong>Inputs:</strong> Age Group = "Young adults (18–25 years)", Bedtime = 23:30.</p>
              <p><strong>Calculation & Results:</strong> The calculator targets 5-6 sleep cycles (7.5-9 hours). It adds 15 minutes sleep latency to 11:30 PM, making the sleep start time 11:45 PM.</p>
              <ul className="pl-6 list-disc">
                  <li>For 5 cycles (7.5 hours of sleep): Wake up at <strong>7:15 AM</strong>.</li>
                  <li>For 6 cycles (9 hours of sleep): Wake up at <strong>8:45 AM</strong>.</li>
              </ul>
              <p className="mt-2">The student can choose the 7:15 AM wake-up time for their early class, confident that they will wake up feeling more refreshed than if they had set their alarm for 7:30 AM.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Parent of a Newborn</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a newborn knows they'll be up in a few hours but wants to maximize a short window of sleep. They manage to go to bed at <strong>10:00 PM</strong>.</p>
              <p><strong>Inputs:</strong> Age Group = "Adults (26–64 years)", Bedtime = 22:00.</p>
              <p><strong>Calculation & Results:</strong> Even a few cycles can help. The calculator shows wake-up times for shorter sleep durations, which is perfect for fragmented sleep.</p>
              <ul className="pl-6 list-disc">
                  <li>For 3 cycles (4.5 hours of sleep): Wake up at <strong>2:45 AM</strong>.</li>
                  <li>For 4 cycles (6 hours of sleep): Wake up at <strong>4:15 AM</strong>.</li>
              </ul>
              <p className="mt-2">This allows the parent to set an alarm to feel as refreshed as possible before the baby's next feed, rather than being woken by the baby's cry from a deep sleep.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: Planning for a Full Night's Rest</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> An adult wants to get a full night's sleep and plans to go to bed at <strong>10:15 PM</strong>.</p>
              <p><strong>Inputs:</strong> Age Group = "Adults (26–64 years)", Bedtime = 22:15.</p>
              <p><strong>Calculation & Results:</strong> The tool suggests wake-up times that align with completing 5 or 6 sleep cycles.</p>
              <ul className="pl-6 list-disc">
                  <li>Recommended Wake-Up Time for 5 cycles (7.5 hours of sleep): <strong>6:00 AM</strong>.</li>
                  <li>Recommended Wake-Up Time for 6 cycles (9 hours of sleep): <strong>7:30 AM</strong>.</li>
              </ul>
              <p className="mt-2">This helps the user pick a wake-up time that fits their schedule while maximizing the chance of waking up energized.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Wake-Up Time Calculator is a powerful tool for anyone looking to optimize their daily energy and mood. For professionals, using it to plan your wake-up time can be the key to a productive morning, ensuring you arrive at work alert and focused rather than groggy and dependent on caffeine. By aligning your alarm with your sleep cycles, you maximize the cognitive restoration that happens during sleep, improving problem-solving skills and creativity. You can stop being a victim of your alarm clock and start using it as a strategic tool.
          </p>
          <p className="mt-4">
            For parents, this tool is a lifesaver. When your own sleep is fragmented, making every minute count is crucial. If you know you only have a 4-hour window, you can use this calculator to set an alarm for 4.5 hours after your bedtime, ensuring you wake up at the end of a cycle instead of being jolted out of deep sleep. This can be the difference between feeling functional and feeling completely drained. It can also be used to establish healthy routines for older children and teenagers. By showing them their optimal wake-up times, you can help them understand the science of sleep and empower them to build a schedule that supports their academic performance and emotional well-being. Combine it with the <Link href="/bedtime-by-age-calculator">Bedtime by Age Calculator</Link> to create a consistent and effective sleep schedule for the whole family.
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
                <TableCell><strong>You hit the snooze button multiple times every morning.</strong></TableCell>
                <TableCell>This is a classic sign that your alarm is waking you from deep sleep. Use the calculator to find a wake-up time that lands at the end of a cycle. Set your alarm for that single, precise time and commit to getting up immediately. Place your alarm across the room so you have to physically get out of bed.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You have an important event and need to be extra sharp.</strong></TableCell>
                <TableCell>Prioritize getting a full 5 or 6 sleep cycles for a few nights leading up to the event. Use our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to work backward from your required wake-up time and find the perfect bedtime to hit this target.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Your weekend schedule is completely different from your weekday one.</strong></TableCell>
                <TableCell>It's okay to sleep in, but try to wake up at one of your calculated times. For example, if you go to bed late, aim for a wake-up time that still completes a full number of cycles (e.g., wake up at 9:15 AM instead of 9:00 AM). This minimizes the "social jetlag" that can disrupt your body clock.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You need to plan a nap.</strong></TableCell>
                <TableCell>This tool is for overnight sleep, but the same principles apply. For a quick "power nap," limit it to 20-25 minutes to avoid entering deep sleep. For a fully restorative nap, aim for a full 90-minute cycle. Use our dedicated <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> for this.</TableCell>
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
                <TableCell>Ignoring Sleep Latency</TableCell>
                <TableCell>Users calculate cycles from the moment they get in bed, not from when they actually fall asleep, throwing off the timing.</TableCell>
                <TableCell>The calculator automatically adds an average of 15 minutes for this. If you know you take longer to fall asleep, consider starting your bedtime routine earlier or use our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> for a precise measurement and adjust your bedtime accordingly.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Sticking to a Rigid "8-Hour" Rule</TableCell>
                <TableCell>There's a common belief that exactly 8 hours is the magic number, but waking up after 8 hours can interrupt a sleep cycle.</TableCell>
                <TableCell>Focus on cycle lengths. 7.5 hours (5 cycles) or 9 hours (6 cycles) are often better targets for waking up refreshed. Trust the cycle math, not just the clock.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Inconsistent Use</TableCell>
                <TableCell>Using the calculator only on weekends or for special occasions, which doesn't help regulate the body's clock.</TableCell>
                <TableCell>The greatest benefits come from consistency. Use the calculator to establish a regular sleep-wake rhythm every day of the week to stabilize your <Link href="/circadian-rhythm-calculator">circadian rhythm</Link>.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
            To truly master your mornings, use this calculator as a guide to build a powerful sleep routine. A pro tip is to create a "wind-down" hour before your target bedtime. This helps ensure you fall asleep within the 15-minute average latency the calculator uses. Dim the lights, avoid screens, and do something relaxing. This signals to your brain that sleep is coming. Another expert insight is to pay attention to your body. While 90 minutes is the average cycle length, yours might be slightly different (e.g., 85 or 95 minutes). If the suggested wake-up times consistently feel a little off, try adjusting your alarm by 10-15 minutes earlier or later for a week to see if you can find your personal sweet spot. Finally, for a holistic approach, combine this tool with our <Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link>. A great wake-up time is only effective if the sleep you're getting is high quality and uninterrupted.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Why is waking up at the end of a sleep cycle so important?</AccordionTrigger>
              <AccordionContent>
                Waking up at the end of a cycle means you are in a lighter stage of sleep, closer to natural wakefulness. Being forced awake during deep sleep (Stage N3) causes sleep inertia, that groggy, disoriented feeling that can last for hours. This calculator helps you avoid that by scheduling your alarm for the optimal moment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What if the suggested wake-up times don't fit my schedule?</AccordionTrigger>
              <AccordionContent>
                If the optimal times don't work, your best bet is to adjust your bedtime. Use our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to work backward from the time you <strong>must</strong> wake up. This will help you find a bedtime that still allows you to complete a full number of sleep cycles.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How accurate is the 15-minute estimate for falling asleep?</AccordionTrigger>
              <AccordionContent>
                This is a population average for healthy adults. If you have trouble falling asleep (high sleep latency), your actual sleep time will be shorter. You can measure your personal average with our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> and mentally adjust your bedtime accordingly.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Does this tool work for naps?</AccordionTrigger>
              <AccordionContent>
                This tool is designed for overnight sleep. For naps, different rules apply to avoid grogginess. A short 20-minute power nap or a full 90-minute cycle are generally best, as they avoid waking from deep sleep. Use our dedicated <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> for nap-specific advice.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Why do I need to select an age group?</AccordionTrigger>
              <AccordionContent>
              Sleep needs change dramatically with age. Selecting your age group allows the calculator to recommend an appropriate number of sleep cycles. For example, it will suggest more cycles for a teenager than for an older adult to meet their higher sleep requirement. See our <Link href="/bedtime-by-age-calculator">Bedtime by Age Calculator</Link> for more details.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>Can I use this for my baby?</AccordionTrigger>
              <AccordionContent>
                Yes. Select the "Infant" or "Newborn" age group. The calculator will suggest wake-up times based on the higher number of sleep cycles they need. However, for more detailed baby schedules that include naps and feedings, the <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link> is a more suitable tool.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>What if I wake up during the night?</AccordionTrigger>
              <AccordionContent>
                Waking up during the night disrupts your sleep cycles and reduces your <Link href="/sleep-efficiency-calculator">sleep efficiency</Link>. While this calculator doesn't account for awakenings, consistently waking up at a cycle-appropriate time can still help you feel better than being jarred awake by an alarm at a random moment.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>Is it better to get 7.5 hours of sleep or 8 hours?</AccordionTrigger>
              <AccordionContent>
                For most people, it's better to get 7.5 hours (five full 90-minute cycles) than 8 hours. Waking up after 8 hours means you are likely in the middle of your sixth sleep cycle, which can cause grogginess. This calculator is designed to help you hit those 7.5 or 9-hour marks.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>How does this relate to my circadian rhythm?</AccordionTrigger>
              <AccordionContent>
                Your circadian rhythm is your body's 24-hour internal clock. Using this calculator to maintain a consistent wake-up time every day—even on weekends—is one of the most powerful ways to stabilize your circadian rhythm, leading to better sleep quality overall. Check out our <Link href="/circadian-rhythm-calculator">Circadian Rhythm Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>Will this cure my sleep problems?</AccordionTrigger>
              <AccordionContent>
                This tool is a powerful aid for improving sleep hygiene, but it is not a medical device. If you have persistent sleep problems, such as insomnia or a large <Link href="/sleep-debt-calculator">sleep debt</Link> that never improves, it is important to consult a healthcare professional for a proper diagnosis.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                          <li><Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link></li>
                          <li><Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
