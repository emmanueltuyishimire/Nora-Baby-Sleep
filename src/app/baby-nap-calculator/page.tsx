import { Baby } from "lucide-react";
import Link from "next/link";
import { Metadata } from 'next';
import dynamic from "next/dynamic";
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import JsonLd from "@/components/json-ld";
import { Skeleton } from "@/components/ui/skeleton";

const BabyNapCalculator = dynamic(
  () => import('@/components/baby-nap-calculator').then(mod => mod.BabyNapCalculator),
  { 
    ssr: false,
    loading: () => (
      <Card>
        <CardHeader>
          <CardTitle>Plan Your Baby's Naps</CardTitle>
          <CardDescription>Enter your baby's age and wake-up time to generate a nap schedule.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Skeleton className="w-1/2 h-8" />
          <Skeleton className="w-full h-10" />
           <div className="flex justify-center">
              <Skeleton className="h-11 w-56" />
          </div>
        </CardContent>
      </Card>
    )
  }
);


export const metadata: Metadata = {
  title: "Baby Nap Calculator — Simplify Your Baby’s Nap Schedule",
  description: "Calculate the ideal nap times and durations for your baby based on age and wake windows. End nap-time battles and ensure your baby gets the restorative daytime sleep they need.",
  alternates: {
    canonical: '/baby-nap-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Baby Nap Calculator",
  "description": "Calculate the ideal nap times and durations for your baby based on age and wake windows. End nap-time battles and ensure your baby gets the restorative daytime sleep they need.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/baby-nap-calculator",
  "featureList": [
    "Age-adaptive nap scheduling",
    "Wake-window based logic",
    "Dynamic nap calculation based on morning wake-up time",
    "Provides specific start and end times for each nap"
  ],
  "screenshot": "https://norababysleep.store/og-image.png" // Generic OG image as placeholder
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
    "name": "Baby Nap Calculator",
    "item": "https://norababysleep.store/baby-nap-calculator"
  }]
};

export default function BabyNapCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Baby className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Baby Nap Calculator — Simplify Your Baby’s Nap Schedule
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Struggling with your baby’s naps? Our calculator uses age-appropriate wake windows to suggest the perfect nap times and durations, helping you prevent overtiredness, create a predictable routine, and improve both daytime and nighttime sleep.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <BabyNapCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">Decoding Daytime Sleep: Your Guide to Happier Naps</h2>
          
          <p>
            For parents, nap time can feel like a high-stakes puzzle where the rules are constantly changing. One day your baby naps for two peaceful hours; the next, they fight sleep for an hour only to wake up after 20 minutes, cranky and overtired. This frustrating inconsistency is a major pain point for parents who are simply trying to ensure their child gets the restorative daytime sleep crucial for their development, mood, and even nighttime rest. Common worries like "Is my baby napping too much or too little?", "When should their next nap be?", and "Why are they taking such short naps?" are why we created the <strong>Baby Nap Calculator</strong>. This tool is designed to cut through the confusion. It replaces guesswork with a clear, science-backed schedule based on one of the most important concepts in pediatric sleep: wake windows. By understanding and applying age-appropriate wake windows, you can anticipate your baby's need for sleep before they become overtired, leading to easier nap times, more consistent nap durations, and a happier, more well-rested baby. This calculator is a parent's best friend, working alongside our <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link> to build a predictable and healthy routine.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Baby Nap Calculator provides a flexible yet structured nap schedule by leveraging the concept of "wake windows"—the maximum amount of time a baby can comfortably stay awake between sleep periods. This approach is highly effective because it adapts to your baby's biological sleep rhythms, which change rapidly during the first few years of life. The calculator synthesizes established pediatric sleep guidelines to give you a practical, actionable plan for your day.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Age of Your Baby:</strong> This is the most critical input. You can enter your baby's age in either months or weeks. The calculator uses this to determine the appropriate number of naps per day and the corresponding wake windows.</li>
            <li><strong>Morning Wake-Up Time:</strong> This is the time your baby started their day. The calculator uses this as the anchor point to calculate the entire day's nap schedule.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator's engine is powered by a table of age-based sleep data, which includes the typical number of naps and the average wake window length for each age bracket.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Age</TableHead>
                <TableHead>Number of Naps</TableHead>
                <TableHead>Wake Window</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>0-8 Weeks</TableCell><TableCell>4-6</TableCell><TableCell>45-60 minutes</TableCell></TableRow>
              <TableRow><TableCell>2-3 Months</TableCell><TableCell>3-4</TableCell><TableCell>1-1.5 hours</TableCell></TableRow>
              <TableRow><TableCell>4-6 Months</TableCell><TableCell>3</TableCell><TableCell>1.5-2.5 hours</TableCell></TableRow>
              <TableRow><TableCell>7-12 Months</TableCell><TableCell>2</TableCell><TableCell>2.5-3.5 hours</TableCell></TableRow>
              <TableRow><TableCell>13-18 Months</TableCell><TableCell>1-2</TableCell><TableCell>3-4 hours (before transition)</TableCell></TableRow>
              <TableRow><TableCell>18+ Months</TableCell><TableCell>1</TableCell><TableCell>4-6 hours</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The calculation process unfolds sequentially through the day:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Nap_1_Start_Time = Morning_Wake_Up_Time + Wake_Window_1
            </code>
          </pre>
          <p>
            The calculator then estimates a nap duration (which varies by nap and age—for example, the last nap of the day is often shorter).
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Nap_1_End_Time = Nap_1_Start_Time + Estimated_Nap_Duration
            </code>
          </pre>
          <p>
          This pattern continues for each subsequent nap, a-s the starting point for the next wake window.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Nap_2_Start_Time = Nap_1_End_Time + Wake_Window_2
            </code>
          </pre>
          <p>
            The tool is designed to be a guide, not a rigid mandate. It acknowledges that wake windows can lengthen as the day progresses (e.g., the wake window before bedtime is often the longest). It also smartly handles the transition from multiple naps to fewer naps, which can be a tricky period for parents. By providing a clear schedule, it helps prevent the most common nap problem: putting a baby down when they are either under-tired (and will fight sleep) or overtired (and will be fussy and difficult to settle).
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Age-Adaptive Scheduling:</strong> Automatically adjusts the number of naps and wake windows based on your baby's age in weeks or months.</li>
            <li><strong>Wake-Window Based Logic:</strong> Uses the gold-standard "wake window" method to predict when your baby will be ready for sleep.</li>
            <li><strong>Dynamic Nap Calculation:</strong> Generates a full day's nap schedule based on your baby's actual morning wake-up time.</li>
            <li><strong>Clear, Timed Results:</strong> Provides specific start and end times for each nap, removing guesswork.</li>
            <li><strong>Nap Transition Guidance:</strong> Helps parents navigate the tricky transitions from 4 to 3 naps, 3 to 2, and 2 to 1.</li>
            <li><strong>Mobile-First Design:</strong> Easily access and adjust your baby's nap schedule from your phone while on the go.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Enter Your Baby's Age:</strong> Select "Weeks" or "Months" and enter your baby's current age.</li>
            <li><strong>Set Their Wake-Up Time:</strong> Use the time input to enter the time your baby woke up and started their day.</li>
            <li><strong>Calculate Nap Schedule:</strong> Click the "Calculate Nap Schedule" button.</li>
            <li><strong>Review the Schedule:</strong> The tool will display a suggested start and end time for each nap throughout the day, along with the corresponding wake window. Use this as your guide for the day.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The 4-Month-Old on 3 Naps</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent has a 4-month-old who woke up at <strong>6:30 AM</strong>. They are struggling with short naps and an unpredictable schedule.</p>
              <p><strong>Inputs:</strong> Age = 4 months, Wake-Up Time = 06:30.</p>
              <p><strong>Calculation & Results:</strong> The calculator identifies that a 4-month-old typically needs 3 naps with wake windows around 1.5-2.5 hours.</p>
              <ul className="pl-6 list-disc">
                  <li><strong>Nap 1:</strong> Starts around <strong>8:15 AM</strong> (1h 45m wake window). Estimated 1.5-hour duration.</li>
                  <li><strong>Nap 2:</strong> Starts around <strong>11:45 AM</strong> (2h wake window). Estimated 1.5-hour duration.</li>
                  <li><strong>Nap 3 (Catnap):</strong> Starts around <strong>3:30 PM</strong> (2h 15m wake window). Estimated 30-45 minute duration.</li>
              </ul>
              <p className="mt-2">This provides the parent with a clear structure, helping them anticipate their baby's sleepy cues and avoid overtiredness, which is a common cause of short "catnaps."</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The 10-Month-Old on 2 Naps</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a 10-month-old needs to plan their day. The baby woke at <strong>7:00 AM</strong>.</p>
              <p><strong>Inputs:</strong> Age = 10 months, Wake-Up Time = 07:00.</p>
              <p><strong>Calculation & Results:</strong> The calculator schedules two naps with longer wake windows (around 3-3.5 hours).</p>
              <ul className="pl-6 list-disc">
                  <li><strong>Nap 1:</strong> Starts around <strong>10:00 AM</strong> (3h wake window). Estimated 1.25-hour duration.</li>
                  <li><strong>Nap 2:</strong> Starts around <strong>2:30 PM</strong> (3.25h wake window). Estimated 1.25-hour duration.</li>
              </ul>
              <p className="mt-2">This schedule allows the parent to confidently plan outings and activities during the baby's long wake windows.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: Navigating the 2-to-1 Nap Transition</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a 14-month-old is confused. Some days their toddler seems to need two naps, other days just one. The toddler woke at <strong>6:45 AM</strong>.</p>
              <p><strong>Inputs:</strong> Age = 14 months, Wake-Up Time = 06:45.</p>
              <p><strong>Calculation & Results:</strong> The calculator acknowledges the transition phase. It might offer two potential schedules:</p>
              <ul className="pl-6 list-disc">
                  <li><strong>Two-Nap Day:</strong> Nap 1 at 10:15 AM, Nap 2 at 3:15 PM (for days with shorter naps).</li>
                  <li><strong>One-Nap Day:</strong> A single, longer nap starting around <strong>12:15 PM</strong> (after a 5.5-hour morning wake window).</li>
              </ul>
              <p className="mt-2">This helps the parent understand that flexibility is key during this transition and gives them a plan for either scenario, reducing the stress of uncertainty. For more help with this stage, our <Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link> is a great resource.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Baby Nap Calculator is a sanity-saver for parents navigating the complex world of infant sleep. Its most immediate use case is creating a predictable daily rhythm. For new parents, the first few months can feel like a chaotic blur of feeding and sleeping. This tool provides an anchor, a suggested schedule that brings a sense of order and predictability. By following the recommended wake windows, parents can prevent their baby from becoming overtired—the number one cause of crying, fussiness, and difficulty settling. When a baby is put down for a nap at the right time, they fall asleep more easily and are more likely to connect sleep cycles for a longer, more restorative nap.
          </p>
          <p className="mt-4">
          Another critical use case is for planning your life. With a clear nap schedule, you can finally arrange for that coffee date, run errands, or schedule appointments without fear of being interrupted by a screaming, sleep-deprived baby. It empowers you to reclaim parts of your day. Furthermore, this tool is invaluable during nap transitions. The move from three naps to two, or two to one, is notoriously difficult. The calculator provides a data-driven guide, helping you stretch wake windows appropriately and decide when it's time to drop a nap. By improving daytime sleep, you are also laying the foundation for better nighttime sleep. A well-napped baby is less likely to be overtired at bedtime, reducing bedtime battles and frequent night wakings. This tool, combined with the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link>, creates a holistic sleep plan that benefits the entire family.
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
                <TableCell><strong>Baby woke up early from a nap.</strong></TableCell>
                <TableCell>Don't panic. The next wake window starts from when they woke up, not when they were 'supposed' to. You may need to slightly shorten this wake window, as they will be tired sooner. Adjust on the fly.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Stuck in a "catnap trap" (30-45 minute naps).</strong></TableCell>
                <TableCell>This is often a sign of overtiredness. Use the calculator to ensure you are putting the baby down at the *end* of the recommended wake window, but not past it. Watch for early sleepy cues (staring into space, turning away from stimuli) and begin the nap routine then.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>My baby's wake windows don't match the calculator exactly.</strong></TableCell>
                <TableCell>The calculator provides an average. Your baby is unique! Use the calculator's times as a starting point, but if your baby is consistently showing sleepy cues 15 minutes earlier, follow their lead. Think of the calculator as a guide, not a dictator.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>The last nap of the day is pushing bedtime too late.</strong></TableCell>
                <TableCell>It's common to cap the last nap (especially for babies on 3+ naps) to 30-45 minutes to preserve bedtime. Wake your baby gently from this nap to ensure they have enough sleep pressure built up for the night.</TableCell>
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
                <TableCell>Strictly Watching the Clock</TableCell>
                <TableCell>Parents ignore their baby's sleepy cues, waiting for the exact time the calculator suggests.</TableCell>
                <TableCell>Use the calculator's time as a target, but start the nap routine when you see sleepy cues (e.g., yawning, rubbing eyes, losing interest in play). The cues are the truth-teller.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Stretching Wake Windows Too Quickly</TableCell>
                <TableCell>In an attempt to drop a nap, parents push wake windows too far, leading to an overtired baby who then sleeps poorly.</TableCell>
                <TableCell>Increase wake windows gradually, by just 10-15 minutes every few days. Let your baby adjust slowly. An overtired baby will not nap well.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Inconsistency</TableCell>
                <TableCell>Having a different schedule every day makes it impossible for a baby's internal clock to set.</TableCell>
                <TableCell>Use the calculator to create a predictable routine. While some flexibility is needed, aim for naps and bedtime to happen within a consistent 30-minute range each day.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
          As a sleep strategist, I advise parents to see the Baby Nap Calculator not just as a scheduler, but as an educational tool. A pro tip for navigating tricky days is to use the "reset nap." If the day goes off the rails with short naps, aim for one solid, assisted nap (in a carrier, car, or held) to ensure your baby gets some restorative sleep. This helps you get back on track for the rest of the day without accumulating a massive <Link href="/sleep-debt-calculator">sleep debt</Link>. Another expert insight is to remember that the wake window before bedtime is usually the longest one your baby can handle. You can use this to your advantage to build sleep pressure for a better night's sleep. Finally, think about the full 24-hour picture. Our <Link href="/newborn-sleep-tracker">Newborn Sleep Tracker</Link> and <Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link> are designed to help you see how daytime sleep impacts nighttime sleep. A day with well-timed, restorative naps almost always leads to a night with fewer wakings.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>What are "wake windows"?</AccordionTrigger>
              <AccordionContent>
                A wake window is the period of time a baby can comfortably stay awake between sleep periods. It starts the moment they wake up and ends when they are ready for their next sleep. These windows lengthen as the baby gets older, from as short as 45 minutes for a newborn to several hours for a toddler.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>My baby is fighting naps. Is the calculator wrong?</AccordionTrigger>
              <AccordionContent>
                Not necessarily. Nap fighting is often caused by timing. If a baby is put down too early (under-tired) or too late (overtired), they will resist sleep. Use the calculator as a guide and observe your baby's sleepy cues. If they seem wide awake, try extending the wake window by 10-15 minutes. If they are fussy and frantic, you may have missed the window.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How do I handle nap transitions?</AccordionTrigger>
              <AccordionContent>
                Nap transitions (like from 3 to 2 naps) are gradual. For a few weeks, you might have a mix of 2-nap and 3-nap days. Be flexible. On days with shorter naps, you may need the extra one. On days with long naps, you can stretch the wake windows and manage with fewer naps. The calculator can help you model both scenarios.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>What if my baby only takes short 30-minute "catnaps"?</AccordionTrigger>
              <AccordionContent>
              Short naps are very common, especially from 3-5 months. They are often caused by overtiredness or the inability to connect sleep cycles. Ensure your timing is right using the calculator, the sleep environment is dark and boring, and give your baby a few minutes to see if they will fall back asleep on their own. Calculating their <Link href="/sleep-debt-calculator">sleep debt</Link> can also show the impact of these short naps.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Does the length of the morning nap affect the rest of the day?</AccordionTrigger>
              <AccordionContent>
                Yes, absolutely. A long, restorative morning nap often sets the tone for a great day of sleep. A short morning nap can lead to a cycle of overtiredness and more short naps. The next wake window always begins when the baby wakes up, so you will need to adjust the rest of the day.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>How does this calculator relate to the Ideal Bedtime Calculator?</AccordionTrigger>
              <AccordionContent>
                They work together. The Baby Nap Calculator plans the daytime schedule. The end of the last nap determines the final wake window of the day. You can then use the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to ensure the bedtime is appropriate and allows for a full night of sleep before their expected morning wake-up.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>What's a good nap routine?</AccordionTrigger>
              <AccordionContent>
                A nap routine is a short (5-10 minute), predictable sequence of events that signals it's time for sleep. It could be as simple as: change diaper, close curtains, sing one song, place in crib awake. Consistency is key.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>When should I drop the last nap of the day?</AccordionTrigger>
              <AccordionContent>
                You should consider dropping the last nap when it starts pushing bedtime significantly later, or when your baby consistently resists it for over a week. At that point, you will need to gradually lengthen the other wake windows to compensate.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>Is it okay for my baby to nap in a carrier or car seat?</AccordionTrigger>
              <AccordionContent>
                Motion naps are great for emergencies or when you're on the go! However, it's best for most naps to be in a stationary, flat, safe sleep space (like a crib or bassinet), as this sleep is typically more restorative.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>How is this different from the Nap Duration Calculator?</AccordionTrigger>
              <AccordionContent>
                This tool schedules the *entire day* of naps based on wake windows. The <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> is more for adults or older children and focuses on the length of a single nap (e.g., a power nap vs. a full sleep cycle nap) to optimize alertness.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                          <li><Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link></li>
                          <li><Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
