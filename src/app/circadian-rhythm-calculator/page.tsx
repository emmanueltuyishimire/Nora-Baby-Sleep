import { Sunrise } from "lucide-react";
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
import { CircadianRhythmCalculator } from "@/components/circadian-rhythm-calculator";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Circadian Rhythm Calculator — Discover Your Chronotype",
  description: "Are you a morning lark or a night owl? Take our quiz to discover your chronotype and learn how to align your schedule with your body's natural clock for better sleep and more energy.",
  alternates: {
    canonical: '/circadian-rhythm-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Circadian Rhythm Calculator (Chronotype Quiz)",
  "description": "A quiz-based tool to help users discover their chronotype (e.g., Morning Lark, Night Owl) and receive personalized advice for aligning their lifestyle with their natural sleep-wake cycle.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/circadian-rhythm-calculator",
  "featureList": [
    "Quiz-based assessment of sleep preferences",
    "Identifies chronotype: Morning Lark, Hummingbird, or Night Owl",
    "Provides personalized lifestyle and productivity advice based on chronotype"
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
    "name": "Circadian Rhythm Calculator",
    "item": "https://norababysleep.store/circadian-rhythm-calculator"
  }]
};

export default function CircadianRhythmCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Sunrise className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Circadian Rhythm Calculator — What's Your Chronotype?
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
          Ever feel like you're fighting your own body clock? Our quiz helps you identify your natural sleep-wake pattern (chronotype) to unlock a more energized and productive life. Find out if you're a Morning Lark, a Night Owl, or somewhere in between.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <CircadianRhythmCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">Unlocking Your Body's Internal Clock</h2>
          
          <p>
            In our 24/7 world, we're often forced into schedules that feel unnatural. For some, waking up at 6 AM is effortless, while for others, it's a daily battle against their own biology. This constant struggle against your internal programming is a major pain point. It leads to "social jetlag," where your body clock is out of sync with your social, school, or work obligations, resulting in chronic fatigue, reduced productivity, and even mood disturbances. You might wonder, "Why am I so tired in the morning, even after 8 hours of sleep?" or "Why do I get my best ideas at 11 PM?" The answer lies in your <strong>chronotype</strong>—your body's innate predisposition to sleep and wake at certain times. This is why we created the <strong>Circadian Rhythm Calculator</strong>. It’s a quiz-based tool designed to help you identify your chronotype: whether you're a Morning Lark, a Night Owl, or a Hummingbird in between. Understanding your chronotype is the first step to creating a lifestyle that works *with* your body's natural rhythms, not against them, leading to more restorative sleep and more energized days.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            This calculator is not based on numerical inputs like bedtime or wake time, but is a quiz that assesses your biological predispositions. It's a simplified version of the scientifically-validated Morningness-Eveningness Questionnaire (MEQ), designed to quickly and accurately identify your probable chronotype based on your preferences and peak performance times.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>A series of multiple-choice questions</strong> about your natural sleep-wake habits and energy levels throughout the day.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Scoring:</strong>
          </p>
          <p>
          Each answer you select is assigned a point value. The calculator sums these points to generate a final score, which then maps to one of three primary chronotypes.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Question</TableHead>
                <TableHead>Example Answer & Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell>Preferred wake-up time</TableCell><TableCell>"5:00 AM - 6:30 AM" (5 points) vs. "10:00 AM - 12:00 PM" (1 point)</TableCell></TableRow>
              <TableRow><TableCell>Peak performance time</TableCell><TableCell>"8:00 AM - 10:00 AM" (4 points) vs. "7:00 PM - 10:00 PM" (1 point)</TableCell></TableRow>
              <TableRow><TableCell>Self-identification</TableCell><TableCell>"Definitely a morning person" (6 points) vs. "Definitely an evening person" (0 points)</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The total score is then categorized as follows:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              If Score > 20: You are a Morning Lark.
              <br />
              If Score > 10: You are a Hummingbird (Intermediate).
              <br />
              Else: You are a Night Owl.
            </code>
          </pre>
          <p>
            This scoring system allows the calculator to place you on a spectrum from strong morning preference to strong evening preference, providing a clear and actionable result. Your chronotype is largely genetic, but understanding it can help you make informed decisions about your daily schedule for optimal well-being.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Quiz-Based Assessment:</strong> A short, engaging set of questions to determine your natural sleep-wake preference.</li>
            <li><strong>Science-Backed Logic:</strong> Based on the principles of the Morningness-Eveningness Questionnaire (MEQ) used in sleep research.</li>
            <li><strong>Three Core Chronotypes:</strong> Identifies you as a Morning Lark, Night Owl, or Hummingbird.</li>
            <li><strong>Personalized Results:</strong> Provides a detailed description of your chronotype and actionable advice tailored to your biological rhythm.</li>
            <li><strong>Action-Oriented Advice:</strong> Offers tips on structuring your day, from ideal workout times to when you should do your most demanding work.</li>
            <li><strong>Mobile-First Design:</strong> Take the quiz and discover your chronotype easily from any device.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Start the Quiz:</strong> Navigate to the calculator section on this page.</li>
            <li><strong>Answer the Questions:</strong> For each question, select the answer that best describes your natural tendencies, not what your current schedule forces you to do.</li>
            <li><strong>Submit Your Answers:</strong> Once you've answered all the questions, click the "Discover My Chronotype" button.</li>
            <li><strong>Review Your Result:</strong> The tool will display your chronotype along with a detailed explanation and personalized recommendations for your sleep schedule, productivity, and lifestyle.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The Morning Lark</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A user naturally wakes up early, feels most productive before noon, and gets tired in the early evening.</p>
              <p><strong>Quiz Answers:</strong> They choose options like "waking up at 6 AM," feeling "very alert" upon waking, and identifying as a "morning person."</p>
              <p><strong>Result & Analysis:</strong> Their score is 23, identifying them as a <strong>Morning Lark</strong>. The analysis confirms that their body is naturally programmed for an early-to-bed, early-to-rise schedule. The advice would include scheduling important meetings in the morning, doing creative work before lunch, and protecting their early bedtime to avoid burnout. It would recommend using the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to find a bedtime around 9-10 PM.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Night Owl</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A user struggles to wake up for their 9-5 job, feels groggy until lunchtime, and gets a "second wind" of energy and creativity in the evening.</p>
              <p><strong>Quiz Answers:</strong> They select answers like "prefer waking up at 10 AM," feeling "very tired" after waking, and considering themselves an "evening person."</p>
              <p><strong>Result & Analysis:</strong> Their score is 8, identifying them as a <strong>Night Owl</strong>. The analysis explains that their internal clock runs later than a typical 9-5 schedule. The advice would focus on strategies to manage this mismatch: getting morning sunlight immediately upon waking to help reset their clock, saving creative or important tasks for the afternoon/evening if possible, and negotiating a more flexible work schedule if their job allows. It would also warn against accumulating a large <Link href="/sleep-debt-calculator">sleep debt</Link> from forcing an early schedule.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 3: The Hummingbird</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A user is moderately flexible. They don't love early mornings but don't stay up extremely late either. Their energy is fairly stable throughout the day.</p>
              <p><strong>Quiz Answers:</strong> Their answers are mostly in the middle ranges, preferring to wake around 7:30-8:30 AM and feeling "fairly refreshed" upon waking.</p>
              <p><strong>Result & Analysis:</strong> Their score is 15, identifying them as a <strong>Hummingbird</strong>. The analysis explains that they are an intermediate type, which is the most common chronotype. This gives them more flexibility than extreme Larks or Owls. The advice would focus on maintaining a consistent sleep schedule to support their stable rhythm and using tools like the <Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link> to fine-tune their wake-up times for optimal energy.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Circadian Rhythm Calculator is a powerful tool for self-discovery and life optimization. For students, it's a game-changer. A Night Owl student who understands their chronotype can stop feeling guilty about studying late and instead structure their schedule to match their peak focus hours. They might choose afternoon classes over 8 AM lectures, leading to better academic performance. For professionals, it can inform career choices and work habits. A Morning Lark might thrive in a traditional 9-5 role, while a Night Owl could be better suited for jobs with flexible hours, shift work, or creative, project-based deadlines.
          </p>
          <p className="mt-4">
          In relationships, understanding your and your partner's chronotypes can foster empathy and reduce conflict. If a Morning Lark and a Night Owl are a couple, they can understand why their energy levels differ and find compromises, such as creating different wind-down routines. For parents, identifying your child's chronotype is revolutionary. It can explain why your toddler is bursting with energy at 6 AM or why your teenager has trouble falling asleep before 11 PM. This knowledge allows you to tailor their schedules and environments to support their natural rhythm, reducing bedtime battles and creating a more harmonious home life. It provides the "why" behind the schedules suggested by our <Link href="/bedtime-by-age-calculator">Bedtime by Age Calculator</Link>.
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
                <TableCell><strong>You're a Night Owl with an 8 AM job.</strong></TableCell>
                <TableCell>Expose yourself to bright light (preferably sunlight) for 15-20 minutes immediately after waking. This is the most powerful signal to reset your internal clock and suppress melatonin, helping you feel more alert.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You're a Morning Lark who needs to stay up for a social event.</strong></TableCell>
                <TableCell>Try a short "power nap" in the late afternoon (around 4-5 PM). Use our <Link href="/nap-duration-calculator">Nap Duration Calculator</Link> to time a 20-minute nap. This can give you a boost of energy to get through the evening without feeling completely drained.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Your energy crashes in the afternoon.</strong></TableCell>
                <TableCell>This is a natural dip in the circadian rhythm for most chronotypes. Instead of reaching for a coffee, try a 10-20 minute power nap or a short walk outside in the bright light.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>Your schedule is inconsistent.</strong></TableCell>
                <TableCell>Even if you're a flexible Hummingbird, consistency is key. Try to keep your wake-up time within a 60-minute window, even on weekends. This stabilizes your circadian rhythm and improves sleep quality.</TableCell>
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
                <TableCell>Fighting Your Chronotype</TableCell>
                <TableCell>A Night Owl tries to force themselves to become a Morning Lark through sheer willpower.</TableCell>
                <TableCell>While you can shift your rhythm slightly, you can't fundamentally change it. It's better to work *with* your chronotype. Accept your natural pattern and build strategies to manage it within the constraints of your life.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ignoring Light/Dark Cues</TableCell>
                <TableCell>Using bright screens late at night (for Night Owls) or not getting morning light (for Larks).</TableCell>
                <TableCell>Be deliberate with light exposure. All chronotypes should avoid blue light from screens for an hour before bed. Night Owls should prioritize morning light, and Morning Larks should dim the lights in the evening to prepare for sleep.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Letting Weekends Derail You</TableCell>
                <TableCell>A Night Owl stays up until 3 AM and sleeps until noon on weekends, causing "social jetlag."</TableCell>
                <TableCell>Try to limit the difference between your weekday and weekend sleep schedules to 1-2 hours. A massive shift makes it much harder to wake up on Monday morning.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
          As a sleep strategist, I encourage you to see your chronotype not as a limitation, but as a superpower. Once you know your rhythm, you can schedule your life for peak performance. A pro tip for Night Owls is to use the evening for creative or deep-focus work, as your brain is most active then. For Morning Larks, tackle your most dreaded task first thing in the morning when your willpower is at its highest. An expert insight is to time your meals with your chronotype. Try to have your largest meals during your peak energy periods and avoid heavy meals close to your natural bedtime, as this can interfere with sleep quality. Finally, use this knowledge to communicate your needs. Explaining to your family or manager, "I'm a Night Owl, so my brain is sharpest in the afternoon," can help you set expectations and structure your day for success.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Can I change my chronotype?</AccordionTrigger>
              <AccordionContent>
                Your chronotype is largely determined by genetics, so you can't fundamentally change from a Night Owl to a Morning Lark. However, you can shift your rhythm slightly (about 1-2 hours) through consistent habits, particularly with light exposure, meal timing, and a strict sleep schedule.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What is "social jetlag"?</AccordionTrigger>
              <AccordionContent>
                Social jetlag is the mismatch between your body's internal clock and your socially imposed schedule (work, school). It's common in Night Owls who have to wake up early. The effect is similar to flying across time zones every weekend.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>I'm a Hummingbird. Does that mean I don't need a schedule?</AccordionTrigger>
              <AccordionContent>
                While you have more flexibility, a consistent schedule is still beneficial for everyone. It helps stabilize your circadian rhythm, leading to more predictable energy levels and better sleep quality. Use your flexibility to your advantage, but don't neglect routine.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How does age affect chronotype?</AccordionTrigger>
              <AccordionContent>
                Chronotype changes throughout our lifespan. Young children are often Morning Larks. During adolescence, there is a significant shift towards being a Night Owl. As we move into older adulthood, the preference tends to shift back towards morningness.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>How does this relate to the Ideal Bedtime Calculator?</AccordionTrigger>
              <AccordionContent>
                They work together perfectly. Once you know your chronotype, you have a better understanding of your natural sleep window. You can then use the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link> to pinpoint a specific bedtime within that window that aligns with your wake-up time and sleep cycles.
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
                          <li><Link href="/sleep-cycle-calculator">Sleep Cycle Calculator</Link></li>
                          <li><Link href="/sleep-debt-calculator">Sleep Debt Calculator</Link></li>
                          <li><Link href="/bedtime-by-age-calculator">Bedtime by Age Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>Living with Your Chronotype: A Guide for Night Owls and Morning Larks</li>
                          <li>The Power of Light: How to Reset Your Internal Clock</li>
                          <li>Social Jetlag: Are Your Weekends Ruining Your Sleep?</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
