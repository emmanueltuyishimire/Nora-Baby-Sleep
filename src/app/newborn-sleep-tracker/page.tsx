import { ClipboardList } from "lucide-react";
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
import { NewbornSleepTracker } from "@/components/newborn-sleep-tracker";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Newborn Sleep Tracker — Log & Calculate Total Daily Sleep",
  description: "Easily log your newborn's fragmented sleep periods to calculate their total daily sleep. Understand your baby's patterns and ensure they get the rest they need for healthy development.",
  alternates: {
    canonical: '/newborn-sleep-tracker',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Newborn Sleep Tracker",
  "description": "Easily log a newborn's fragmented sleep periods to calculate their total daily sleep in a 24-hour period.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/newborn-sleep-tracker",
  "featureList": [
    "Dynamic sleep log for multiple sleep periods",
    "Automatic calculation of total 24-hour sleep",
    "Handles sleep periods that cross midnight",
    "Simple interface designed for tired parents"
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
    "name": "Newborn Sleep Tracker",
    "item": "https://norababysleep.store/newborn-sleep-tracker"
  }]
};

export default function NewbornSleepTrackerPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <ClipboardList className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Newborn Sleep Tracker — Log & Calculate Total Daily Sleep
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Feeling lost in the blur of newborn sleep? Our tracker simplifies the chaos by letting you log every sleep session, no matter how short, to calculate your baby's total sleep over 24 hours. Gain peace of mind and valuable insights into your baby's unique patterns.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <NewbornSleepTracker />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">Decoding the Fourth Trimester: Your Guide to Newborn Sleep</h2>
          
          <p>
            Welcome to the beautiful, bewildering world of newborn care. If you're a new parent, you're likely operating in a time warp where days and nights blur into a continuous cycle of feeding, changing, and soothing. The most pressing question on your mind is almost certainly: "Is my baby sleeping enough?" Newborn sleep is nothing like adult sleep; it's erratic, fragmented, and utterly unpredictable. This lack of a discernible pattern is a major pain point for parents, creating anxiety and exhaustion. Trying to remember if that 40-minute doze in the carrier "counts" or whether the three short naps this morning add up to enough rest is a mental load you don't need. This is why we created the <strong>Newborn Sleep Tracker</strong>. It's not a scheduler—because newborns don't do schedules—but a simple, powerful logging tool. It allows you to quickly record every sleep period, from a 20-minute catnap to a 3-hour stretch, and instantly calculates the total sleep in a 24-hour period. This tool removes the guesswork, provides reassurance, and helps you spot emerging patterns. It's the essential first step before you even think about tools like the <Link href="/baby-nap-calculator">Baby Nap Calculator</Link>, offering a clear picture of your baby's reality during the chaotic but precious fourth trimester.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Newborn Sleep Tracker is designed for simplicity and accuracy, serving as a digital log to replace scattered notes or a tired parent's memory. Its primary function is to sum up multiple, fragmented sleep periods over a 24-hour cycle to give you a clear total. It understands that newborn sleep isn't one long block but a series of short, unpredictable bursts.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Sleep Periods:</strong> The core of the tracker is a dynamic list where you log each sleep session. For each session, you provide:
              <ul>
                  <li><strong>Start Time:</strong> The time your newborn fell asleep.</li>
                  <li><strong>End Time:</strong> The time your newborn woke up.</li>
              </ul>
            </li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator's engine is fundamentally an aggregator. For each sleep entry you create, it calculates the duration in minutes and then adds it to a running total.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Age</TableHead>
                <TableHead>Total Daily Sleep Recommendation</TableHead>
                <TableHead>Typical Sleep Pattern</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>0-4 Weeks</TableCell><TableCell>15-17+ hours</TableCell><TableCell>Sleep in 1-4 hour stretches, day and night.</TableCell></TableRow>
              <TableRow><TableCell>1-3 Months</TableCell><TableCell>14-16 hours</TableCell><TableCell>May start having a longer stretch of 4-6 hours at night.</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The calculation process is straightforward:</p>
          <p><strong>1. Duration of a Single Sleep Period:</strong> The tool calculates the difference between the end time and start time for each log entry.</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Sleep_Duration_Minutes = End_Time - Start_Time
            </code>
          </pre>
          <p>The calculator is built to handle overnight sleep. If a sleep period crosses midnight (e.g., starts at 10:00 PM and ends at 1:00 AM), it correctly calculates a 3-hour duration.</p>
          
          <p><strong>2. Total Sleep Calculation:</strong> The primary function is to sum the durations of all individual sleep periods you have logged.</p>
          <pre className="p-4 my-4 rounded-md bg-muted text-primary">
            <code className="font-code">
              <strong>Total_24hr_Sleep = Sum(Sleep_Duration_Minutes_1, Sleep_Duration_Minutes_2, ... , Sleep_Duration_Minutes_N)</strong>
            </code>
          </pre>
          <p>
            The final output is presented in hours and minutes, giving you a clear and accurate total. For example, if you log three sleep periods of 2h 30m, 1h 15m, and 45m, the tool will sum these to provide a total of 4h 30m. This simple aggregation is incredibly powerful, as it turns the chaotic reality of newborn sleep into a single, understandable number that you can compare against pediatric guidelines.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Dynamic Sleep Log:</strong> Easily add or remove as many sleep periods as needed throughout the day.</li>
            <li><strong>Automatic Totaling:</strong> Instantly calculates the total sleep duration from all logged entries in a 24-hour period.</li>
            <li><strong>Handles Overnight Sleep:</strong> Correctly calculates sleep durations that cross midnight.</li>
            <li><strong>Clear Results:</strong> Displays the total sleep in a clear hours-and-minutes format, alongside the average newborn sleep range for quick comparison.</li>
            <li><strong>Reset and Start Fresh:</strong> A simple "Reset" button allows you to clear the log and start a new 24-hour tracking period.</li>
            <li><strong>Mobile-First Design:</strong> Designed for tired parents to use with one hand on their phone while holding their baby.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Start a Log:</strong> When your newborn falls asleep, click "Add Sleep Period."</li>
            <li><strong>Enter Start and End Times:</strong> Use the time inputs to log when the sleep session began and when it ended. The initial log will have one entry.</li>
            <li><strong>Add More Sessions:</strong> Each time your baby sleeps, add another period. The calculator will automatically update the total sleep time.</li>
            <li><strong>Review the Total:</strong> At any point, you can see the running total of your baby's sleep for the current 24-hour cycle.</li>
            <li><strong>Reset for a New Day:</strong> After 24 hours, click "Reset" to clear the log and begin tracking for the new day.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: A "Typical" Newborn Day</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent of a 2-week-old wants to know if their baby is sleeping enough. They log all sleep periods over a 24-hour cycle.</p>
              <p><strong>Inputs:</strong></p>
              <ul className="pl-6 list-disc">
                  <li>Log 1: 01:00 to 03:30 (2.5 hours)</li>
                  <li>Log 2: 04:15 to 06:00 (1.75 hours)</li>
                  <li>Log 3: 07:30 to 08:15 (0.75 hours)</li>
                  <li>Log 4: 10:00 to 12:00 (2 hours)</li>
                  <li>... and so on for the entire day.</li>
              </ul>
              <p className="mt-2"><strong>Analysis & Results:</strong> The calculator sums up all these small chunks. Let's say the final calculated total is <strong>15 hours and 45 minutes</strong>. The tool would display this total next to the recommended range (15-17+ hours), giving the parent immediate reassurance that even though the sleep was broken, their baby is getting an appropriate amount of rest.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Fussy Day with Short Naps</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A 6-week-old baby is having a difficult day, only taking very short "catnaps." The parents are worried.</p>
              <p><strong>Inputs:</strong> The parents log numerous short naps: 10:00-10:25, 11:30-12:00, 13:15-13:40, etc.</p>
              <p><strong>Analysis & Results:</strong> At the end of the 24-hour period, the calculator might show a total sleep of only <strong>12 hours and 30 minutes</strong>. This is significantly below the 14-16 hours recommended for this age. Seeing this clear data, the parents know this isn't just a "feeling"—the baby is genuinely sleep-deprived. This empowers them to focus on getting more sleep the next day, perhaps through assisted napping (carrier, contact naps), and to identify this as a pattern worth discussing with their pediatrician. It helps them quantify their own <Link href="/sleep-debt-calculator">sleep debt</Link> as well.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: Identifying Day/Night Confusion</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A parent uses the tracker for three consecutive days for their 4-week-old baby.</p>
              <p><strong>Inputs:</strong> They log all sleep periods each day.</p>
              <p><strong>Analysis & Results:</strong> While the total sleep each day is a healthy 16 hours, the parent notices from their log that the longest sleep stretches (4-5 hours) are consistently happening from 9 AM to 2 PM, while the night is broken into short 45-minute to 1-hour chunks. The tracker doesn't diagnose this, but by providing a clear, written log, it allows the parent to see the pattern of day/night confusion. This insight prompts them to work on circadian rhythm cues, like exposing the baby to bright light in the morning and keeping nights dark and boring.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Newborn Sleep Tracker is a lifeline for parents in the fourth trimester. Its most critical use case is providing concrete data to answer the nagging question, "Is my baby getting enough sleep?" In a period filled with anxiety and second-guessing, having a simple tool to add up the scattered minutes and hours of newborn sleep provides immense peace of mind. It transforms a parent's vague feeling of "I think she slept a lot today" into a confident "She slept for 16.5 hours." This data is invaluable for pediatrician appointments, allowing you to give a clear, quantitative answer when asked about your baby's sleep habits.
          </p>
          <p className="mt-4">
            Another key use case is pattern recognition. Newborns don't have schedules, but they do have patterns. By logging sleep for several days, you might start to notice an emerging rhythm. Perhaps your baby always has a long, deep sleep in the late morning, or maybe they consistently get fussy in the early evening. Identifying these patterns helps you anticipate your baby's needs. You can learn to start the nap routine *before* they become an overtired mess, leading to a calmer baby and a more relaxed parent. This tool isn't about enforcing a schedule; it's about respectfully observing and learning your unique baby's cues, laying the foundation for a healthy sleep routine that can later be refined with tools like the <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link> as they grow.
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
                <TableCell><strong>You forgot to log a nap.</strong></TableCell>
                <TableCell>Don't stress. The goal is a general picture, not perfection. Make your best guess. If you're consistently forgetting, try logging the nap right as the baby wakes up, while you're getting them out of the crib or carrier.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>The baby wakes up as soon as you put them down.</strong></TableCell>
                <TableCell>This is very normal for newborns. Don't count it as a nap. Soothe them and try again. For tracking purposes, only log periods where the baby was actually asleep for more than a few minutes.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>All the naps are short "catnaps."</strong></TableCell>
                <TableCell>This is also very normal. Newborn sleep cycles are short (45-60 mins). Use the tracker to ensure the *total* amount of sleep is adequate, even if it comes in small packages. Short naps are still restorative.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You're too tired to enter times.</strong></TableCell>
                <TableCell>Keep it simple. You don't have to log every single minute. Round to the nearest 5 or 10 minutes. The goal is to get a solid estimate of their total sleep, not to be a perfect timekeeper.</TableCell>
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
                <TableCell>Trying to Force a Schedule</TableCell>
                <TableCell>Parents hear about "wake windows" and try to apply a rigid schedule to a 3-week-old.</TableCell>
                <TableCell>Use this tool for tracking *only*, not scheduling. For the first 8-12 weeks, follow your baby's sleepy cues. The patterns will emerge naturally over time. Scheduling comes later.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Logging "Drowsy" Time as Sleep</TableCell>
                <TableCell>A parent might log the start time from when the baby's eyes first closed, even if they were stirring for 20 more minutes.</TableCell>
                <TableCell>Only log from the time the baby is truly asleep and settled. This will give you a more accurate picture of their restorative sleep.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Comparing Your Baby to Others</TableCell>
                <TableCell>A friend's baby is sleeping for 5-hour stretches, causing anxiety.</TableCell>
                <TableCell>Every baby is different. Use the tracker to understand *your* baby's unique needs. As long as their total sleep is within the healthy range and they are growing well, that is what matters.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
          As a pediatric sleep strategist, I advise new parents to use this tracker as a tool for empowerment, not for stress. A pro tip is to "reset" the tracker at the same time each day (e.g., at 7 AM) to get a consistent 24-hour picture. This helps you compare apples to apples when looking at different days. Another expert insight is to add a note in a separate app or notebook next to your sleep logs. Did you try a swaddle for one nap? Did a loud noise wake the baby? This qualitative data, paired with the quantitative data from our tracker, can provide powerful insights. Finally, remember to track your own sleep using the <Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link>. Your well-being is just as important. Seeing your own sleep debt quantified can be the push you need to ask for help and prioritize your own rest when possible.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>What are "sleepy cues" for a newborn?</AccordionTrigger>
              <AccordionContent>
                Look for yawning, eye-rubbing, staring off into space, turning away from stimulation, and jerky arm or leg movements. A cry is usually a late sign of tiredness, so try to catch them before they get to that point.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>My newborn has their days and nights mixed up. What can I do?</AccordionTrigger>
              <AccordionContent>
                This is called day/night confusion and is very common. During the day, expose them to bright, natural light and normal household noises. At night, keep the environment dark, quiet, and boring. This will help their <Link href="/circadian-rhythm-calculator">circadian rhythm</Link> develop.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How is this different from the Baby Sleep Schedule Calculator?</AccordionTrigger>
              <AccordionContent>
                This Newborn Tracker is for logging and totaling sleep for a baby who does not yet have a predictable schedule (typically 0-3 months). The <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link> is for older babies (4+ months) to help create a predictable routine based on wake windows.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Why is my baby sleeping so much?</AccordionTrigger>
              <AccordionContent>
              Newborns need a lot of sleep for rapid brain and body development—often 16-17 hours or more per day! If your baby is eating well, has plenty of wet/dirty diapers, and seems content when awake, then a large amount of sleep is normal and healthy.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Is it okay for my newborn to only contact nap?</AccordionTrigger>
              <AccordionContent>
                Yes, for a newborn, a nap is a nap! Contact naps, carrier naps, or car seat naps all "count" towards their total sleep. In the fourth trimester, the priority is ensuring they get enough sleep, however it happens. Don't worry about "bad habits" yet.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>How many hours of sleep should a newborn get?</AccordionTrigger>
              <AccordionContent>
                According to the American Academy of Sleep Medicine, newborns (0-3 months) should get between 14-17 hours of sleep over a 24-hour period, though some may need even more. Our <Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link> uses these guidelines.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>When will my baby start sleeping through the night?</AccordionTrigger>
              <AccordionContent>
                "Sleeping through the night" for a young baby often means a 5-6 hour stretch, not 10-12 hours. Most babies are not developmentally capable of sleeping for long stretches until they are 4-6 months old, once their sleep cycles mature and they can go longer between feeds.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>Should I wake my newborn to feed them?</AccordionTrigger>
              <AccordionContent>
                In the first few weeks, yes. Most pediatricians recommend waking a newborn to feed every 2-3 hours during the day and every 3-4 hours at night until they have surpassed their birth weight and are gaining weight steadily. Always follow your pediatrician's advice.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>What's the best way to track my baby's sleep?</AccordionTrigger>
              <AccordionContent>
                Using a simple digital tool like this one is ideal. It's faster than pen and paper and does the math for you. The key is consistency. Try to log each sleep period as it ends to ensure accuracy.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>How does this tracker relate to the Ideal Bedtime Calculator?</AccordionTrigger>
              <AccordionContent>
                This tracker is for the phase before a set bedtime exists. Once your baby is around 4 months old and their circadian rhythm has developed, you can start using the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to establish a more formal and consistent bedtime.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools & Articles</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/sleep-debt-calculator">Sleep Debt Calculator (for Parents)</Link></li>
                          <li><Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link></li>
                          <li><Link href="/baby-nap-calculator">Baby Nap Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>A Guide to the Fourth Trimester</li>
                          <li>Understanding Your Newborn's Sleepy Cues</li>
                          <li>Day/Night Confusion in Babies: How to Fix It</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
