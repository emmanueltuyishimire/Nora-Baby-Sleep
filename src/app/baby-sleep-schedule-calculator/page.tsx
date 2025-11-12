import { CalendarDays } from "lucide-react";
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


const BabySleepScheduleCalculator = dynamic(
  () => import('@/components/baby-sleep-schedule-calculator').then(mod => mod.BabySleepScheduleCalculator),
  { 
    ssr: false,
    loading: () => (
       <Card>
        <CardHeader>
          <CardTitle>Build Your Baby's Daily Schedule</CardTitle>
          <CardDescription>Enter your baby's age and wake-up time to generate a sample routine.</CardDescription>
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
  title: "Baby Sleep Schedule Calculator — Build a Predictable Daily Routine",
  description: "Create a complete, age-appropriate daily schedule for your baby, including naps, feedings, and bedtime. End the guesswork and build a predictable routine for a happier baby.",
  alternates: {
    canonical: '/baby-sleep-schedule-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Baby Sleep Schedule Calculator",
  "description": "Create a complete, age-appropriate daily schedule for your baby, including naps, feedings, and bedtime.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/baby-sleep-schedule-calculator",
  "featureList": [
    "Holistic daily planning (sleep, feeding, playtime)",
    "Age-adaptive logic for wake windows and nap frequency",
    "Promotes 'Eat-Play-Sleep' structure",
    "Dynamic timeline generation based on wake-up time"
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
    "name": "Baby Sleep Schedule Calculator",
    "item": "https://norababysleep.store/baby-sleep-schedule-calculator"
  }]
};

export default function BabySleepScheduleCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <CalendarDays className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Baby Sleep Schedule Calculator — Build Your Daily Routine
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Struggling to create a predictable day for your baby? Our calculator generates a sample daily schedule for naps, feedings, and playtime based on your baby's age and wake-up time, helping you bring structure and harmony to your day.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <BabySleepScheduleCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">The Blueprint for a Predictable Day</h2>
          
          <p>
          For new parents, each day can feel like a chaotic and unpredictable series of events, governed by the whims of a tiny human. The constant questions—"When should the next nap be?", "Is it time for a feed?", "How long should they be awake?"—are exhausting. This feeling of being reactive rather than proactive is a major pain point, leading to overtired babies, missed sleepy cues, and stressed parents. The <strong>Baby Sleep Schedule Calculator</strong> is designed to be your daily blueprint. It cuts through the chaos by providing a structured yet flexible sample schedule that integrates sleep, feeding, and awake time into a cohesive rhythm. By leveraging age-appropriate guidelines, this tool helps you anticipate your baby's needs, creating the predictability that both babies and parents crave. It's the perfect companion to our <Link href="/baby-nap-calculator">Baby Nap Calculator</Link>, taking nap times and weaving them into a complete 24-hour plan that can reduce fussiness, improve sleep, and restore a sense of order to your home.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Baby Sleep Schedule Calculator creates a comprehensive daily timeline by integrating three core components of a baby's day: wake windows, nap durations, and feeding intervals. It synthesizes established pediatric guidelines to generate a logical and easy-to-follow routine that adapts to your baby's developmental stage.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Baby's Age:</strong> You can enter your baby's age in either weeks or months. This is the primary driver for the entire schedule, as it determines the appropriate number of naps, length of wake windows, and typical feeding frequency.</li>
            <li><strong>Morning Wake-Up Time:</strong> This sets the anchor for the day. The entire schedule is calculated sequentially from the moment your baby starts their day.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator's engine is built on a dataset of age-specific sleep and feeding patterns. It prioritizes the "eat-play-sleep" cycle, which is a highly effective routine for preventing babies from associating feeding with sleep.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Age</TableHead>
                <TableHead>Total Sleep (24h)</TableHead>
                <TableHead>Naps</TableHead>
                <TableHead>Wake Window</TableHead>
                <TableHead>Feeding Frequency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>0-8 Weeks</TableCell><TableCell>14-17 hrs</TableCell><TableCell>4-6+</TableCell><TableCell>45-60 min</TableCell><TableCell>~2-3 hrs</TableCell></TableRow>
              <TableRow><TableCell>2-4 Months</TableCell><TableCell>13-15 hrs</TableCell><TableCell>3-4</TableCell><TableCell>1.5-2 hrs</TableCell><TableCell>~2.5-3.5 hrs</TableCell></TableRow>
              <TableRow><TableCell>4-6 Months</TableCell><TableCell>12-15 hrs</TableCell><TableCell>3</TableCell><TableCell>2-2.5 hrs</TableCell><TableCell>~3-4 hrs</TableCell></TableRow>
              <TableRow><TableCell>7-10 Months</TableCell><TableCell>12-14 hrs</TableCell><TableCell>2</TableCell><TableCell>2.5-3.5 hrs</TableCell><TableCell>~3-4 hrs</TableCell></TableRow>
              <TableRow><TableCell>11-18 Months</TableCell><TableCell>11-14 hrs</TableCell><TableCell>1-2</TableCell><TableCell>3.5-5 hrs</TableCell><TableCell>~4-5 hrs</TableCell></TableRow>
              <TableRow><TableCell>18+ Months</TableCell><TableCell>11-13 hrs</TableCell><TableCell>1</TableCell><TableCell>5-6 hrs</TableCell><TableCell>Meals + Snacks</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The scheduling algorithm works as follows:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Event_1 (Feed) = Morning_Wake_Up_Time
              <br />
              Event_2 (Play) = After_Feed_1
              <br />
              Event_3 (Nap_1_Start) = Morning_Wake_Up_Time + First_Wake_Window
            </code>
          </pre>
          <p>
            The calculator then estimates the nap duration based on age and the time of day (e.g., morning naps are often longer, late afternoon naps are shorter).
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Nap_1_End_Time = Nap_1_Start_Time + Nap_Duration
            </code>
          </pre>
          <p>
          The next cycle begins from the moment the nap ends. The calculator intelligently places the next feed, often shortly after waking, and then calculates the subsequent nap.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Event_4 (Feed_2) = Nap_1_End_Time
              <br />
              Event_5 (Play) = After_Feed_2
              <br />
              Event_6 (Nap_2_Start) = Nap_1_End_Time + Second_Wake_Window
            </code>
          </pre>
          <p>
            This pattern repeats throughout the day, creating a timeline of events. The tool is smart enough to know that wake windows often lengthen as the day progresses. It finally calculates a target bedtime based on the end of the last nap and the final wake window, which helps parents establish a consistent end to the day. For a more detailed look at bedtime, our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> is a great resource.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Holistic Daily Planning:</strong> Generates a complete 24-hour schedule including sleep, feeding, and playtimes.</li>
            <li><strong>Age-Adaptive Logic:</strong> Automatically adjusts wake windows, number of naps, and feeding frequency based on your baby's age.</li>
            <li><strong>"Eat-Play-Sleep" Structure:</strong> Promotes a healthy routine by separating feeding from sleep to prevent sleep associations.</li>
            <li><strong>Dynamic Timeline Generation:</strong> Creates a unique schedule based on your baby's actual wake-up time, providing a flexible plan for the day ahead.</li>
            <li><strong>Clear Event Timeline:</strong> Outputs a clear, chronological list of daily events (e.g., "7:00 AM: Wake & Feed," "8:30 AM: Nap 1").</li>
            <li><strong>Mobile-First Design:</strong> Access and reference your baby's schedule easily from your phone, wherever you are.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Enter Your Baby's Age:</strong> Select "Weeks" or "Months" and provide your baby's current age.</li>
            <li><strong>Set Their Morning Wake-Up Time:</strong> Use the time input to set the time your baby's day began.</li>
            <li><strong>Calculate Schedule:</strong> Click the "Generate Daily Schedule" button.</li>
            <li><strong>Review the Timeline:</strong> The tool will display a chronological list of suggested events for the day, including wake-up, feeds, naps, and bedtime. Use this as a flexible guide.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The 3-Month-Old's Day</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent with a 3-month-old who wakes at <strong>7:00 AM</strong> needs a predictable routine.</p>
              <p><strong>Inputs:</strong> Age = 3 months, Wake-Up Time = 07:00.</p>
              <p><strong>Calculation & Results:</strong> The calculator identifies that a 3-month-old needs 3-4 naps and has wake windows of about 1.5-2 hours.</p>
              <ul className="pl-6 list-disc">
                  <li><strong>7:00 AM:</strong> Wake & Feed</li>
                  <li><strong>8:30 AM - 9:45 AM:</strong> Nap 1 (after 1.5hr wake window)</li>
                  <li><strong>9:45 AM:</strong> Feed</li>
                  <li><strong>11:30 AM - 12:45 PM:</strong> Nap 2 (after ~1.75hr wake window)</li>
                  <li><strong>12:45 PM:</strong> Feed</li>
                  <li><strong>2:45 PM - 3:30 PM:</strong> Nap 3 (after 2hr wake window)</li>
                  <li>And so on, leading to a suggested bedtime.</li>
              </ul>
              <p className="mt-2">This provides a clear structure, helping the parent anticipate hunger and sleep cues before the baby becomes fussy.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The 8-Month-Old on 2 Naps</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent needs to structure the day for their 8-month-old who is solidly on two naps and wakes at <strong>6:30 AM</strong>.</p>
              <p><strong>Inputs:</strong> Age = 8 months, Wake-Up Time = 06:30.</p>
              <p><strong>Calculation & Results:</strong> The calculator schedules two longer naps with extended wake windows (around 3 hours).</p>
              <ul className="pl-6 list-disc">
                  <li><strong>6:30 AM:</strong> Wake & Feed</li>
                  <li><strong>9:30 AM - 10:45 AM:</strong> Nap 1 (after 3hr wake window)</li>
                  <li><strong>10:45 AM:</strong> Feed</li>
                  <li><strong>2:15 PM - 3:30 PM:</strong> Nap 2 (after ~3.5hr wake window)</li>
                  <li><strong>3:30 PM:</strong> Feed</li>
                  <li><strong>7:00 PM:</strong> Suggested Bedtime (after 3.5hr final wake window)</li>
              </ul>
              <p className="mt-2">This schedule gives the parent predictable blocks of time for activities, errands, and meals.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: The 1-Year-Old Transitioning to One Nap</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a 13-month-old is unsure whether to offer one or two naps. The baby wakes at <strong>7:15 AM</strong>.</p>
              <p><strong>Inputs:</strong> Age = 13 months, Wake-Up Time = 07:15.</p>
              <p><strong>Calculation & Results:</strong> The tool recognizes this transition period. It might generate a schedule that still includes two naps but with a very short second nap, signaling it's time to transition.</p>
              <ul className="pl-6 list-disc">
                  <li><strong>7:15 AM:</strong> Wake & Feed</li>
                  <li><strong>10:45 AM - 12:00 PM:</strong> Nap 1 (3.5hr wake window)</li>
                  <li><strong>12:00 PM:</strong> Feed (Lunch)</li>
                  <li><strong>4:00 PM - 4:30 PM:</strong> Nap 2 (Catnap, after 4hr wake window)</li>
                  <li><strong>7:45 PM:</strong> Suggested Bedtime</li>
              </ul>
              <p className="mt-2">Seeing the late and short second nap, the parent understands they should start stretching the morning wake window to transition to a single, longer midday nap, as guided by our <Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link>.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Baby Sleep Schedule Calculator is a transformative tool for parents seeking to bring predictability and calm to their daily lives. Its primary use case is for new parents who are overwhelmed and need a starting point for their baby's routine. By generating a clear "eat-play-sleep" timeline, it demystifies the day, helping parents identify when to offer a feed versus when to start a nap routine. This reduces the stress of "cluster feeding" being mistaken for fussiness, or sleepiness being mistaken for hunger. It empowers parents to read their baby's cues with more confidence, fostering a secure and responsive caregiving environment.
          </p>
          <p className="mt-4">
          Another critical use case is for managing transitions. As a baby grows, their sleep needs change, and the 3-to-2 nap transition or the 2-to-1 nap transition can be notoriously difficult. This calculator helps parents visualize what the new schedule should look like, making it easier to gently stretch wake windows and consolidate naps. For caregivers, grandparents, or daycare providers, the printed or shared schedule serves as a vital communication tool, ensuring everyone is on the same page and providing consistent care for the child. Ultimately, a predictable schedule leads to a well-rested baby, which is the foundation for better mood, better feeding, and healthier development. It also helps parents reclaim their own time, reduce their <Link href="/sleep-debt-calculator">sleep debt</Link>, and improve their overall well-being.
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
                <TableCell><strong>Baby woke up earlier than planned.</strong></TableCell>
                <TableCell>Don't try to stick to the old schedule. Start your day from the new wake-up time and use the calculator to generate a fresh schedule for the day. Flexibility is key!</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>The schedule says nap, but baby isn't tired.</strong></TableCell>
                <TableCell>The schedule is a guide. If your baby seems wide awake, try adding 15 more minutes of quiet playtime before starting the nap routine. They may be ready to handle a slightly longer wake window.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>A nap was cut short.</strong></TableCell>
                <TableCell>A short nap will throw off the schedule. The next wake window starts when the baby wakes up. You will likely need to offer the next nap a bit earlier than the schedule originally suggested. Recalculate if needed.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Bedtime seems too late.</strong></TableCell>
                <TableCell>If the last nap of the day is running late and pushing bedtime back, you may need to cap it. Waking your baby after 30-45 minutes from that final catnap can help preserve an earlier, age-appropriate bedtime.</TableCell>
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
                <TableCell>Following the Schedule Too Rigidly</TableCell>
                <TableCell>Parents watch the clock instead of their baby, causing stress when things don't go exactly to plan.</TableCell>
                <TableCell>Treat the schedule as a flexible blueprint, not a strict mandate. Pay attention to your baby's sleepy cues (yawning, staring, fussing) and hunger cues. The schedule provides the "when to look," and your baby provides the "when to act."</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Not Adjusting for Off Days</TableCell>
                <TableCell>A short nap or an early wake-up happens, but parents try to force the original schedule.</TableCell>
                <TableCell>When the day goes off-track, adjust. A short nap means the next wake window will be shorter. An early wake-up means the whole day shifts earlier. Use the calculator to re-generate a plan for the rest of the day.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ignoring the Eat-Play-Sleep Pattern</TableCell>
                <TableCell>Parents fall into the habit of feeding the baby to sleep for every nap and at bedtime.</TableCell>
                <TableCell>Try to separate feeding from sleeping, even by a few minutes of reading a book. This helps prevent a feed-to-sleep association, which can cause frequent night wakings. Use the schedule as a guide to offer feeds upon waking.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
          As a pediatric sleep strategist, I encourage parents to view this calculator as a template for discovering their baby's unique rhythm. A pro tip is to use this tool for a week and take notes. Does your baby consistently seem tired 15 minutes before the suggested nap time? That's valuable data! It means their personal wake window is slightly shorter. Adjust the schedule to fit your baby, not the other way around. Another expert insight is to prioritize the first nap of the day. A well-timed, restorative morning nap often sets the stage for a good day of sleep. If you have to run errands, try to schedule them during a wake window where a nap in a carrier or car seat won't disrupt a key nap, like the long midday nap for an older baby. Finally, remember that consistency is your best friend. A predictable sequence of events helps set your baby's internal clock, making sleep and feeding times much more natural over time.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is the "eat-play-sleep" routine?</AccordionTrigger>
              <AccordionContent>
                It's a routine where you feed your baby upon waking, then have a period of activity ("play"), and then put them down for a nap. This helps prevent the baby from associating feeding with falling asleep, which can lead to more independent sleep skills.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How is this different from the Baby Nap Calculator?</AccordionTrigger>
              <AccordionContent>
                The <Link href="/baby-nap-calculator">Baby Nap Calculator</Link> focuses specifically on finding the start and end times for each nap. This Baby Sleep Schedule Calculator is more holistic—it takes those nap times and integrates them with feeding and playtime to give you a full daily timeline.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>My baby is breastfed on demand. Can I still use this?</AccordionTrigger>
              <AccordionContent>
                Absolutely. While the schedule suggests feeding times, you should always feed a hungry baby. Use the schedule's feeding times as a general guide to ensure you're offering full feeds regularly, but feel free to offer additional snacks or comfort feeds as needed.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>What if my baby's wake windows are different?</AccordionTrigger>
              <AccordionContent>
              The wake windows in the calculator are averages. Many babies have slightly shorter or longer windows. Use the calculator as a starting point for a week, observe your baby's cues, and adjust the schedule by 15 minutes earlier or later to find their personal "sweet spot."
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>The schedule seems to have too many/too few naps.</AccordionTrigger>
              <AccordionContent>
                The number of naps is based on age. If your baby is on the cusp of a nap transition (e.g., around 7-8 months), they might fluctuate between 2 and 3 naps. On days with short naps, they may need the extra one. On days with long naps, they may cope with fewer.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>Why is a consistent schedule so important?</AccordionTrigger>
              <AccordionContent>
              A predictable routine helps regulate your baby's internal clock, or <Link href="/circadian-rhythm-calculator">circadian rhythm</Link>. This makes it easier for them to fall asleep and wake up at predictable times, leading to better sleep quality and a happier baby.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>Does this calculator work for toddlers?</AccordionTrigger>
              <AccordionContent>
                Yes, it works well for younger toddlers who are still napping. Select the appropriate age in months. For more detailed guidance specifically for toddlers (ages 1-3), our <Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link> is also a great resource.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>How do I establish a bedtime routine?</AccordionTrigger>
              <AccordionContent>
                A bedtime routine is a sequence of 3-4 calming activities done in the same order every night before bed. For example: bath, pajamas, feeding, a short book, and then into the crib. It should last about 20-30 minutes.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>What do I do during "play" time for a newborn?</AccordionTrigger>
              <AccordionContent>
                For a newborn, "play" is very simple. It can be tummy time, looking at high-contrast cards, listening to you sing, or simply cuddling and interacting with you. The goal is gentle stimulation during their brief wake window.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>How will I know when it's time to drop a nap?</AccordionTrigger>
              <AccordionContent>
                You'll know it's time to drop a nap when your baby consistently fights the last nap of the day for over a week, that nap starts pushing bedtime too late, or they start waking up very early in the morning.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/baby-nap-calculator">Baby Nap Calculator</Link></li>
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
