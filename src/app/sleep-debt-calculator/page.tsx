import { SleepCalculator } from "@/components/sleep-calculator";
import { Calculator } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Metadata } from "next";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Sleep Debt Calculator — Track Your Sleep Deficit",
  description: "Calculate your accumulated sleep debt with our evidence-based calculator. Log your sleep, get AI-powered advice, and learn how to repay your sleep deficit for better health.",
  alternates: {
    canonical: '/sleep-debt-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Sleep Debt Calculator",
  "description": "Calculates the cumulative sleep deficit (sleep debt) over a one-week period by comparing actual sleep to a recommended target.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/sleep-debt-calculator",
  "featureList": [
    "Age-based sleep recommendations",
    "Weekly sleep data visualization chart",
    "AI-powered personalized sleep tips",
    "Calculates sleep debt or surplus"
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
    "name": "Sleep Debt Calculator",
    "item": "https://norababysleep.store/sleep-debt-calculator"
  }]
};

export default function SleepDebtCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Calculator className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Sleep Debt Calculator — Track & Repay Your Sleep Deficit
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Log your sleep, discover your sleep debt, and get personalized, AI-powered tips to reclaim your rest. Understand how much sleep you truly owe your body.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <SleepCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">Understanding Your Sleep Debt</h2>
          
          <p>
            Welcome to the Sleep Debt Calculator, a foundational tool from Nora Baby Sleep designed to help you quantify one of the most critical metrics for your health and well-being: your sleep deficit. Sleep debt, also known as a sleep deficit, is the cumulative effect of not getting enough sleep. Think of it like a financial debt; every hour of sleep you miss is an hour you 'owe' your body. Over time, this debt can accumulate, leading to significant impacts on your physical, mental, and emotional health. This is especially crucial for parents and caregivers, whose sleep is often fragmented. By understanding your sleep debt, you can take proactive steps to 'repay' it and improve your overall wellness. This calculator is your first step towards better sleep hygiene. For a more granular view of your sleep patterns, consider using our <Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link> to analyze how much of your time in bed is spent in restful sleep, or the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to align your schedule with your body's natural rhythms.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            Our Sleep Debt Calculator uses a straightforward, evidence-based formula to determine your sleep deficit over a one-week period. It compares the amount of sleep you actually get against your recommended sleep target, which is personalized based on your selected age group according to guidelines from the American Academy of Sleep Medicine.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Age Group:</strong> Select the appropriate age category, from "Newborn" to "Older Adult," to load clinically recommended sleep targets.</li>
            <li><strong>Daily Sleep Target:</strong> This is the number of hours of sleep you aim to get each night. The calculator automatically sets a default based on your age group, but you can adjust it to match personal needs.</li>
            <li><strong>Daily Schedule (Bed Time & Wake Time):</strong> For each day of the week, input the time you went to bed and the time you woke up. The tool handles overnight calculations automatically.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
            The core calculation is simple subtraction. First, the tool calculates the duration of sleep for each day.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              For each day:  Actual_Sleep_Hours = Wake_Time − Bed_Time
            </code>
          </pre>
          <p>
            If the wake time is earlier than the bed time (e.g., bed time 23:00, wake time 07:00), the calculator correctly adds 24 hours to the wake time to span the overnight period. It then sums the actual sleep hours for all seven days to get your total weekly sleep.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Total_Actual_Sleep = Sum(Actual_Sleep_Hours_Day_1_to_7)
            </code>
          </pre>
          <p>
            Next, it calculates your total sleep need for the week based on your daily target.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Total_Target_Sleep = Daily_Sleep_Target × 7
            </code>
          </pre>
          <p>
            Finally, it subtracts your total actual sleep from your total target sleep to determine your weekly sleep debt.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted text-primary">
            <code className="font-code">
              <strong>Weekly_Sleep_Debt = Total_Target_Sleep − Total_Actual_Sleep</strong>
            </code>
          </pre>
          <p>
            A positive result indicates a sleep debt (you slept less than your target), while a negative result signifies a sleep surplus. The calculator is designed for universal use and does not need to account for leap years or time zones, as it measures duration within 24-hour periods.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Sleep Debt Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Age-Based Recommendations:</strong> Automatically sets your sleep target based on AASM guidelines for newborns, infants, adults, and more.</li>
            <li><strong>Personalized Sleep Target:</strong> Adjust your target within the recommended range to fit individual needs.</li>
            <li><strong>Weekly Data Visualization:</strong> A bar chart instantly shows you your daily sleep hours against your target, making it easy to spot patterns.</li>
            <li><strong>AI-Powered Sleep Tips:</strong> Enter your sleep habits to receive personalized, actionable advice from our AI to help you reduce your sleep debt.</li>
            <li><strong>Sleep Surplus/Deficit:</strong> The final calculation clearly states whether you have a sleep debt or a surplus for the week.</li>
            <li><strong>Mobile-Friendly Design:</strong> Track your sleep on any device, anywhere.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Select Your Age Group:</strong> Choose the appropriate age range from the dropdown menu to set the recommended sleep target.</li>
            <li><strong>Adjust Your Goal:</strong> Use the "Daily Sleep Target" slider to fine-tune the number of hours you or your child should ideally sleep per night.</li>
            <li><strong>Enter Your Schedule:</strong> For each day from Monday to Sunday, enter your typical "Bed Time" and "Wake Time" using the time input fields.</li>
            <li><strong>Describe Your Habits (Optional):</strong> For AI-powered advice, briefly describe your sleep environment and pre-sleep routine in the "Describe Your Sleep Habits" text box.</li>
            <li><strong>Calculate:</strong> Click the "Calculate Sleep Debt" button.</li>
            <li><strong>View Your Results:</strong> The tool will display your total weekly sleep debt (or surplus), a chart visualizing your week's sleep, and an option to generate personalized tips.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The Busy Parent</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A new parent (Infant age group) aims for the recommended 14 hours for their baby but often gets less due to feeding schedules.</p>
              <p><strong>Inputs:</strong> Age Group = 'Infants (4–11 months)', Target = 14 hours. Actual sleep is fragmented.</p>
              <p>After summing up fragmented sleep periods: Weekday sleep: 12 hrs. Weekend sleep: 13 hrs.</p>
              <p><strong>Calculation:</strong></p>
              <ul className="pl-6 list-disc">
                  <li>Total Actual Sleep: (5 days × 12 hrs) + (2 days × 13 hrs) = 60 + 26 = 86 hours.</li>
                  <li>Total Target Sleep: 14 hours × 7 days = 98 hours.</li>
                  <li><strong>Sleep Debt: 98 − 86 = 12 hours for the baby.</strong></li>
              </ul>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Student During Exams</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A college student with a 8-hour sleep target pulls late nights studying but sleeps in on the weekend.</p>
              <p><strong>Inputs:</strong> Age Group = 'Teenagers (14–17 years)', Target = 8 hours. Mon-Thurs sleep: 02:00 to 07:00 (5 hrs). Fri-Sat sleep: 01:00 to 11:00 (10 hrs). Sun sleep: 23:00 to 07:00 (8 hrs).</p>
              <p><strong>Calculation:</strong></p>
              <ul className="pl-6 list-disc">
                  <li>Total Actual Sleep: (4 × 5) + (2 × 10) + 8 = 20 + 20 + 8 = 48 hours.</li>
                  <li>Total Target Sleep: 8 hours × 7 days = 56 hours.</li>
                  <li><strong>Sleep Debt: 56 − 48 = 8 hours.</strong></li>
              </ul>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: The Wellness-Focused Adult</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> Someone prioritizes sleep, aiming for 8 hours nightly, and mostly achieves it.</p>
              <p><strong>Inputs:</strong> Age Group = 'Adults (26–64 years)', Target = 8 hours. Weekday sleep: 22:00 to 06:00 (8 hrs). Weekend sleep: 22:00 to 07:00 (9 hrs).</p>
              <p><strong>Calculation:</strong></p>
              <ul className="pl-6 list-disc">
                  <li>Total Actual Sleep: (5 × 8) + (2 × 9) = 40 + 18 = 58 hours.</li>
                  <li>Total Target Sleep: 8 hours × 7 days = 56 hours.</li>
                  <li><strong>Sleep Debt: 56 − 58 = -2 hours (a 2-hour surplus).</strong></li>
              </ul>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>This calculator is more than just a numbers game; it’s a practical tool for improving daily life. For parents, it's an essential resource for managing the exhausting early years. By tracking your own sleep debt, you can identify when you're running on empty and need to prioritize rest, perhaps by arranging for your partner to handle a night feeding or by using our <Link href="/baby-nap-calculator">Baby Nap Calculator</Link> to schedule your own rest while the baby sleeps. For your child, tracking their sleep against recommended amounts helps ensure they are getting the restorative sleep crucial for development. If you find your toddler is consistently not meeting their sleep target, our <Link href="/toddler-sleep-calculator">Toddler Sleep Calculator</Link> can provide age-specific guidance.</p>
          <p className="mt-4">
            Beyond parenting, anyone can use this tool to enhance performance and health. Are you feeling groggy and unproductive at work? Quantifying your sleep debt can provide the motivation to adjust your habits. Use the results to set a more consistent bedtime, perhaps with the help of the <Link href="/wake-up-time-calculator">Wake-Up Time Calculator</Link> to ensure you wake up refreshed. For those recovering from illness or intense physical training, ensuring you have a sleep surplus is key to recovery. By monitoring your sleep debt, you can make informed decisions to improve your focus, mood, and overall health.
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
                <TableCell><strong>You have a large sleep debt but can't sleep more at night.</strong></TableCell>
                <TableCell>Incorporate short "power naps" during the day. A 20-minute nap can boost alertness without causing grogginess. Use the <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> to find the perfect nap length.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Your baby or toddler's sleep is inconsistent.</strong></TableCell>
                <TableCell>Focus on total sleep in a 24-hour period, not just one long stretch. Sum up all naps and nighttime sleep. If the total is consistently below the recommended range for their age, they are accumulating a sleep debt.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Weekends throw off your whole schedule.</strong></TableCell>
                <TableCell>Try to limit "sleeping in" to no more than 1-2 hours past your usual wake-up time. This helps repay some debt without completely disrupting your internal clock (circadian rhythm).</TableCell>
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
                <TableCell>Guessing Sleep Times</TableCell>
                <TableCell>Relying on memory instead of actual times.</TableCell>
                <TableCell>For a day or two, note down the exact time you turn off the lights to sleep and the time your alarm goes off.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Using Unrealistic Targets</TableCell>
                <TableCell>Setting a sleep target of 9 hours when your lifestyle only permits 7.</TableCell>
                <TableCell>Start with the recommended target for your age group. It's better to consistently hit a realistic target than to always fail at an unrealistic one.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ignoring Weekend Sleep</TableCell>
                <TableCell>Thinking that weekday sleep is all that matters for work/school performance.</TableCell>
                <TableCell>Input your weekend sleep accurately. Sleeping in can help repay debt, but a chaotic schedule can disrupt your circadian rhythm.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
            To get the most out of this tool, think beyond the numbers. Use your weekly sleep debt result as a conversation starter with your family about sharing sleep-related responsibilities. A 10-hour sleep debt is a clear indicator that you need more support. Another pro tip is to use the chart to identify your "worst" sleep night and analyze why it happens. Is it always on Sunday because of weekend activities? If so, you can plan ahead. For a quick 'repayment' on a significant sleep debt, a well-timed nap can work wonders. Use our <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> to find the optimal nap length to boost alertness without causing grogginess. Remember, consistency is more important than perfection. Aim to reduce your sleep debt gradually rather than making drastic, unsustainable changes to your schedule.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>How accurate is the Sleep Debt Calculator?</AccordionTrigger>
              <AccordionContent>
                The calculator is highly accurate for its purpose, which is to estimate the difference between your target sleep and actual sleep over a week. By incorporating age-based guidelines, it provides a clinically relevant baseline. For a deeper analysis of sleep quality, consider the <Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can I use this for my baby?</AccordionTrigger>
              <AccordionContent>
                Yes! Simply select the "Newborn" or "Infant" age group to adjust the "Daily Sleep Target" to the recommended amount for your baby's age (e.g., 14-17 hours for a newborn). For more specific tools, see our <Link href="/baby-sleep-schedule-calculator">Baby Sleep Schedule Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What is a healthy amount of sleep debt?</AccordionTrigger>
              <AccordionContent>
                Ideally, you should have a sleep debt of zero or a small surplus. A consistent weekly debt of more than 5 hours can negatively impact health. To find out how long recovery might take, see the <Link href="/sleep-recovery-calculator">Sleep Recovery Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Does sleeping in on weekends really work?</AccordionTrigger>
              <AccordionContent>
                It can help repay some of your sleep debt, but it's not a perfect substitute for consistent sleep. It can also disrupt your internal clock. Our <Link href="/circadian-rhythm-calculator">Circadian Rhythm Calculator</Link> can help you understand your body's natural schedule.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>How is sleep debt related to sleep cycles?</AccordionTrigger>
              <AccordionContent>
                Sleep debt is about the quantity of sleep, while sleep cycles are about the quality and structure. To optimize your wake-up time to feel more refreshed, use our <Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6">
              <AccordionTrigger>Does the calculator account for naps?</AccordionTrigger>
              <AccordionContent>
              This calculator focuses on primary sleep periods. For babies and toddlers, you should sum up all sleep periods in a 24-hour cycle and input the total. To understand the restorative power of individual naps, use our specialized <Link href="/nap-duration-calculator">Nap Duration Calculator</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>How long does it take to fall asleep?</AccordionTrigger>
              <AccordionContent>
                The time it takes to fall asleep is called sleep latency. While this tool doesn't measure it, our <Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link> is designed for that specific purpose.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8">
              <AccordionTrigger>What's the best bedtime for me?</AccordionTrigger>
              <AccordionContent>
                That depends on your desired wake-up time and sleep needs. Our <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> can give you a precise recommendation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9">
              <AccordionTrigger>Why do I feel groggy after a long sleep?</AccordionTrigger>
              <AccordionContent>
                This could be due to waking up in the middle of a deep sleep cycle. Try using the <Link href="/wake-up-time-calculator">Wake-Up Time Calculator</Link> to align your alarm with the end of a natural cycle.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10">
              <AccordionTrigger>Can caffeine affect my sleep debt?</AccordionTrigger>
              <AccordionContent>
                Absolutely. Caffeine can make it harder to fall asleep, reducing your total sleep time. Use our <Link href="/caffeine-cutoff-calculator">Caffeine Cutoff Calculator</Link> to find out the best time to stop consuming it.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools & Articles</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link></li>
                          <li><Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link></li>
                          <li><Link href="/nap-duration-calculator">Nap Duration Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>How Baby Sleep Patterns Change With Age</li>
                          <li>Understanding Pediatric Sleep Needs</li>
                          <li>The Science Behind Sleep Cycles</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>

        </div>
      </div>
    </>
  );
}
