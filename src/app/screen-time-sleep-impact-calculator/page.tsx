import { Smartphone } from "lucide-react";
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
import { ScreenTimeImpactCalculator } from "@/components/screen-time-impact-calculator";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Screen Time & Sleep Impact Calculator — Blue Light Effects",
  description: "Get a personalized, AI-driven analysis of how your screen time habits are impacting your sleep quality, melatonin production, and overall health.",
  alternates: {
    canonical: '/screen-time-sleep-impact-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Screen Time Sleep Impact Calculator",
  "description": "Analyzes how screen time habits affect sleep quality by providing an AI-driven report on the impact of blue light on melatonin.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/screen-time-sleep-impact-calculator",
  "featureList": [
    "AI-powered analysis of screen time habits",
    "Personalized impact assessment based on device type and activity",
    "Science-backed explanations of blue light and melatonin",
    "Actionable recommendations to improve sleep hygiene"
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
    "name": "Screen Time Sleep Impact Calculator",
    "item": "https://norababysleep.store/screen-time-sleep-impact-calculator"
  }]
};

export default function ScreenTimeImpactCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Smartphone className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Screen Time Sleep Impact Calculator
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Is your phone ruining your sleep? This tool analyzes your device usage to reveal how blue light is suppressing your melatonin and delaying your body's natural sleep signals. Get an AI-powered report and personalized tips to reclaim your rest.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <ScreenTimeImpactCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">The Hidden Cost of Your Evening Scroll</h2>
          
          <p>
            In today's hyper-connected world, our screens are our constant companions. We work on laptops, unwind with Netflix, and connect with friends on our phones. But this constant exposure, especially in the hours before bed, comes at a hidden cost. The primary pain point for millions isn't just the time spent on screens, but the subsequent struggle to fall asleep and the poor quality of that sleep. You might find yourself lying in bed, mind buzzing, wondering why you're not tired despite being physically exhausted. Or perhaps you sleep for a full eight hours but still wake up feeling groggy. The culprit is often the powerful blue light emitted by your devices. This is why we created the <strong>Screen Time Sleep Impact Calculator</strong>. It's an AI-driven tool designed to move beyond generic advice and provide a personalized analysis of how your specific screen habits are affecting your sleep biology. By understanding the science of blue light and its effect on melatonin, you can learn why your evening scroll is so detrimental and get actionable strategies to mitigate the damage. This tool is a crucial first step for anyone looking to improve their <Link href="/sleep-efficiency-calculator">sleep efficiency</Link> and reduce their <Link href="/sleep-latency-calculator">sleep latency</Link>.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Screen Time Sleep Impact Calculator uses a generative AI model trained in sleep science to provide a qualitative analysis of your screen habits. It doesn't just calculate a number; it interprets your behavior to explain the biological impact on your sleep. The core of its logic revolves around the powerful effect that light, particularly blue-wavelength light, has on your body's production of melatonin, the hormone that signals your brain it's time to sleep.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Total Daily Screen Time:</strong> A rough estimate of your daily exposure to screens.</li>
            <li><strong>Screen Time in Last Hour Before Bed:</strong> This is a critical factor, as light exposure in this window has the most significant impact on melatonin suppression.</li>
            <li><strong>Primary Device Type:</strong> The type of device matters. A phone held close to the face has a more intense effect than a TV across the room.</li>
            <li><strong>Primary Activity Type:</strong> Interactive activities like gaming or scrolling are more stimulating to the brain than passive viewing.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & AI Analysis:</strong>
          </p>
          <p>
          When you submit your habits, the information is sent to an AI model with a specialized prompt that instructs it to act as a sleep scientist. The model's analysis is based on established scientific principles.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Factor</TableHead>
                <TableHead>Impact on Sleep</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell><strong>Blue Light</strong></TableCell><TableCell>Strongly suppresses melatonin production, tricking the brain into thinking it's still daytime.</TableCell></TableRow>
              <TableRow><TableCell><strong>Proximity</strong></TableCell><TableCell>The closer the screen to your face, the higher the intensity of the light and the greater the melatonin suppression.</TableCell></TableRow>
              <TableRow><TableCell><strong>Interactivity</strong></TableCell><TableCell>Engaging content (social media, games, work emails) increases cognitive arousal, making it harder for the brain to wind down.</TableCell></TableRow>
              <TableRow><TableCell><strong>Timing</strong></TableCell><TableCell>Light exposure in the 2-3 hours before your natural bedtime has the most powerful delaying effect on your circadian rhythm.</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The AI model processes your specific inputs through this lens. For example:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              Analyze(Device='Phone', LastHourUse='60 mins', Activity='Scrolling')
            </code>
          </pre>
          <p>
          Given these inputs, the AI would generate an analysis explaining that using a phone (high intensity, close proximity) for 60 minutes before bed while actively scrolling (high cognitive arousal) is a potent combination for delaying sleep onset. It would explain that this habit is likely pushing their natural bedtime later and reducing the quality of their deep sleep. The final output is not a score, but a detailed, personalized HTML report explaining *why* the user is feeling the effects and *what* they can do about it.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>AI-Powered Habit Analysis:</strong> Delivers a personalized, expert-level report on how your specific screen habits are affecting your sleep.</li>
            <li><strong>Science-Backed Explanations:</strong> Clearly explains the biological mechanisms of blue light, melatonin, and circadian rhythm in easy-to-understand language.</li>
            <li><strong>Personalized Impact Assessment:</strong> Connects your inputs (e.g., "scrolling on phone in bed") to likely outcomes (e.g., "difficulty falling asleep, feeling groggy in the morning").</li>
            <li><strong>Actionable Recommendations:</strong> Provides concrete, practical steps to reduce the negative impact of screens, such as setting a "digital sunset."</li>
            <li><strong>Educational Focus:</strong> Designed to educate users on the "why" behind the advice, empowering them to make lasting changes.</li>
            <li><strong>Seamless Integration:</strong> Recommends other relevant tools, like the <Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link>, to build a holistic sleep improvement plan.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Navigate to the Calculator:</strong> Find the interactive calculator section on this page.</li>
            <li><strong>Enter Your Screen Time Habits:</strong> Use the dropdown menus to select your total daily screen time, your usage in the last hour before bed, your primary device, and your typical activity.</li>
            <li><strong>Generate Your Analysis:</strong> Click the "Analyze My Screen Time" button.</li>
            <li><strong>Review Your Personalized Report:</strong> The AI will generate a detailed report in seconds. Read through the analysis of your habits and the actionable recommendations provided.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: The Late-Night Netflix Watcher</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A user watches TV in bed for about an hour every night to wind down but still has trouble sleeping.</p>
              <p><strong>Inputs:</strong> Total Screen Time = "6-8 hours", Last Hour Use = "30-60 minutes", Device = "TV", Activity = "Passive (watching)".</p>
              <p><strong>AI Analysis & Results:</strong> The AI would generate a report explaining that while watching TV is less stimulating than gaming, the blue light from the screen across the room is still enough to suppress melatonin. It would suggest that this "relaxing" habit is actually sending a "daytime" signal to their brain, making it harder to fall asleep. It would recommend stopping TV use 30 minutes before bed and switching to reading a physical book.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: The Student Scrolling on Their Phone</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A student spends over an hour on social media on their phone right before trying to sleep.</p>
              <p><strong>Inputs:</strong> Total Screen Time = "8+ hours", Last Hour Use = "More than 60 minutes", Device = "Phone/Tablet", Activity = "Active (gaming, scrolling)".</p>
              <p><strong>Analysis & Results:</strong> The AI analysis would be direct, explaining that this is a "worst-case scenario" for sleep. It would detail the dual impact: 1) Intense, close-range blue light is maximally suppressing melatonin. 2) The interactive nature of social media is causing high cognitive arousal, putting their brain into a state of alertness, not rest. The recommendation would be a strict "digital sunset" 90 minutes before bed and charging the phone outside the bedroom.</p>
            </CardContent>
          </Card>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            This calculator is a crucial educational tool for anyone living in the digital age. For teenagers and young adults, who often have the highest levels of evening screen use, this tool provides a non-judgmental, scientific explanation for why they feel "tired but wired" at night. It can serve as a wake-up call, providing them with the knowledge to self-regulate their habits for better mental health and academic performance.
          </p>
          <p className="mt-4">
          For working adults, it helps diagnose a common source of insomnia and poor sleep quality. Many people who work late on laptops or check emails on their phone in bed don't realize they are creating a state of "digital jet lag." This tool's analysis can directly link their work habits to their sleep problems, encouraging them to create a better work-life boundary and a dedicated wind-down routine. By understanding how severely screens can impact their rest, users are more motivated to make meaningful changes, such as leaving their phone out of the bedroom or using our <Link href="/wake-up-time-calculator">Wake-Up Time Calculator</Link> to establish a consistent sleep schedule that their new habits can support.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is all screen light bad for sleep?</AccordionTrigger>
              <AccordionContent>
                The blue and green wavelengths of light are the most disruptive to sleep as they are most effective at suppressing melatonin. Red and amber light have a much smaller effect. This is why "night mode" settings, which shift the screen color towards the red end of the spectrum, can be helpful, though reducing brightness and overall use is still most effective.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What is a "digital sunset"?</AccordionTrigger>
              <AccordionContent>
                A digital sunset is a commitment to stop using all backlit screens (phones, tablets, computers, TVs) for a set period before bed, typically 60-90 minutes. This allows your brain's melatonin production to begin naturally, preparing your body for sleep.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Do blue-light-blocking glasses actually work?</AccordionTrigger>
              <AccordionContent>
                Studies show that wearing glasses that filter out blue light in the evening can significantly reduce melatonin suppression. They can be a useful tool if you absolutely must use screens before bed, but creating a screen-free wind-down period is still the best strategy.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Is it okay to listen to a podcast or audiobook to fall asleep?</AccordionTrigger>
              <AccordionContent>
                Yes, this is generally a great alternative to screens. Audio does not involve blue light and is far less stimulating than visual content. For many people, it's an excellent way to wind down. Just ensure the volume is not too loud and the content is calming.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>How does screen time relate to caffeine?</AccordionTrigger>
              <AccordionContent>
              Both blue light and caffeine are powerful stimulants that can delay your natural sleep signals. Combining late-night screen time with an evening coffee is a recipe for insomnia. Use our <Link href="/caffeine-cutoff-calculator">Caffeine Cutoff Calculator</Link> to manage your intake.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools & Articles</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/sleep-latency-calculator">Sleep Latency Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                          <li><Link href="/caffeine-cutoff-calculator">Caffeine Cutoff Calculator</Link></li>
                          <li><Link href="/sleep-efficiency-calculator">Sleep Efficiency Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>The Science of Blue Light and Its Effect on Sleep</li>
                          <li>How to Create a Screen-Free Bedtime Routine</li>
                          <li>Digital Detox: Improving Your Sleep in the Modern World</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
