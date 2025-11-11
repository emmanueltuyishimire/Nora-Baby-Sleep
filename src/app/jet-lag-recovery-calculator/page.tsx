import { Plane } from "lucide-react";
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
import { JetLagRecoveryCalculator } from "@/components/jet-lag-recovery-calculator";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Jet Lag Recovery Calculator — Adjust to a New Time Zone Faster",
  description: "Create a personalized plan to beat jet lag. Our calculator provides a science-backed schedule for light exposure, sleep, and caffeine to help you adjust to a new time zone quickly.",
  alternates: {
    canonical: '/jet-lag-recovery-calculator',
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Jet Lag Recovery Calculator",
  "description": "Creates a personalized, science-based plan for light exposure, sleep, and caffeine to help users rapidly adjust to a new time zone and minimize jet lag.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires a modern web browser with JavaScript enabled.",
  "url": "https://norababysleep.store/jet-lag-recovery-calculator",
  "featureList": [
    "Personalized day-by-day recovery plan",
    "Adjusts recovery timeline based on chronotype",
    "Strategic advice for light exposure, sleep shifting, and caffeine use"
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
    "name": "Jet Lag Recovery Calculator",
    "item": "https://norababysleep.store/jet-lag-recovery-calculator"
  }]
};

export default function JetLagRecoveryCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container flex flex-col items-center gap-8 text-center">
          <div className="p-3 rounded-full bg-accent">
            <Plane className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl font-headline">
            Jet Lag Recovery Calculator — Adjust to Any Time Zone
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Don't let jet lag ruin your trip. Our calculator creates a personalized, science-based plan to help you rapidly shift your internal clock. Get a step-by-step guide for light exposure, sleep times, and strategic caffeine use to feel your best upon arrival.
          </p>
        </div>

        <div className="container max-w-5xl mt-12">
          <JetLagRecoveryCalculator />
        </div>

        <div className="container max-w-3xl mt-16 text-left prose prose-lg">
          <h2 className="mb-4 text-3xl font-bold text-center font-headline">The Blueprint for Beating Jet Lag</h2>
          
          <p>
          You've just stepped off a long-haul flight, excited for your trip, but your body feels like it's been left behind in a different time zone. You're exhausted during the day but wide awake at 3 AM. This debilitating disconnect between the local time and your internal body clock is jet lag, and it's a major pain point that can steal precious days from your vacation or sabotage an important business trip. You wonder, "How do I get on local time faster?" or "Should I take a nap or power through?" The uncertainty and physical discomfort are why we created the <strong>Jet Lag Recovery Calculator</strong>. This tool is your personal strategist, designed to give you a clear, actionable plan to reset your <Link href="/circadian-rhythm-calculator">circadian rhythm</Link> as quickly as possible. It moves beyond generic advice and provides a personalized schedule for the most powerful tools at your disposal: light, sleep, and caffeine. By strategically timing these elements, you can accelerate your adjustment and start feeling human again, faster.
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">How the Calculator Works</h3>
          <p>
            The Jet Lag Recovery Calculator generates a practical, day-by-day adjustment plan based on the most critical factors influencing your circadian rhythm. It synthesizes established principles from sleep science to create a personalized strategy for resetting your internal clock after crossing multiple time zones.
          </p>
          <p>
            <strong>Input Requirements:</strong>
          </p>
          <ul className="pl-6 list-disc">
            <li><strong>Travel Direction (East or West):</strong> This is the most important factor. Traveling east (e.g., USA to Europe) is generally harder on the body than traveling west (e.g., Europe to USA) because you are "losing" time.</li>
            <li><strong>Time Zones Crossed:</strong> The number of time zones you've traveled across determines the magnitude of the circadian disruption.</li>
            <li><strong>Departure Information:</strong> Your departure date and time help anchor the start of your recovery plan.</li>
            <li><strong>Chronotype:</strong> Your natural tendency to be a "Morning Lark" or "Night Owl" affects how easily you adapt. Our calculator uses this to fine-tune your recovery timeline. You can discover your chronotype with our <Link href="/circadian-rhythm-calculator">quiz</Link>.</li>
          </ul>
          <p className="mt-4">
            <strong>Internal Logic & Formula:</strong>
          </p>
          <p>
          The calculator's engine is built on a well-known rule of thumb in sleep medicine, which it then refines with your personal inputs.
          </p>

          <Table className="my-4">
            <TableHeader>
              <TableRow>
                <TableHead>Factor</TableHead>
                <TableHead>Impact on Recovery</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell><strong>Base Rule</strong></TableCell><TableCell>~1 day of recovery per time zone crossed.</TableCell></TableRow>
              <TableRow><TableCell><strong>Eastward Travel</strong></TableCell><TableCell>Follows the base rule (e.g., 6 time zones ≈ 6 days).</TableCell></TableRow>
              <TableRow><TableCell><strong>Westward Travel</strong></TableCell><TableCell>Faster recovery; approximately 1.5 time zones per day (e.g., 6 time zones ≈ 4 days).</TableCell></TableRow>
              <TableRow><TableCell><strong>Chronotype</strong></TableCell><TableCell>Morning Larks adapt faster going east; Night Owls adapt faster going west.</TableCell></TableRow>
            </TableBody>
          </Table>

          <p>The core formula for estimating the recovery duration is:</p>
          <pre className="p-4 my-4 rounded-md bg-muted">
            <code className="font-code">
              If Traveling East: Recovery_Days ≈ Time_Zones_Crossed
              <br />
              If Traveling West: Recovery_Days ≈ Time_Zones_Crossed / 1.5
            </code>
          </pre>
          <p>
            The calculator then adjusts this baseline by adding or subtracting days based on your chronotype. For example, it might subtract a day for a Night Owl traveling west but add a day for that same person traveling east.
          </p>
          <p>
          Once the duration is set, the tool generates a daily plan. The most critical advice revolves around <strong>light exposure</strong>. Light is the single most powerful signal for resetting your circadian rhythm.
          </p>
          <pre className="p-4 my-4 rounded-md bg-muted text-primary">
            <code className="font-code">
              <strong>Traveling East:</strong> Seek morning light, avoid afternoon light.
              <br />
              <strong>Traveling West:</strong> Avoid morning light, seek afternoon light.
            </code>
          </pre>
          <p>
            The generated plan provides a day-by-day guide on when to get light, when to stay in the dark, and how to gradually shift your sleep time to match the new local time. This systematic approach is far more effective than simply trying to "power through."
          </p>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Features of the Tool</h3>
          <ul className="pl-6 list-disc">
            <li><strong>Personalized Recovery Plan:</strong> Generates a day-by-day plan based on your specific travel direction and number of time zones crossed.</li>
            <li><strong>Chronotype Adjustment:</strong> Tailors the recovery timeline based on whether you're a Morning Lark, Hummingbird, or Night Owl for a more accurate estimate.</li>
            <li><strong>Strategic Light Exposure Advice:</strong> Provides clear, daily instructions on when to seek and when to avoid bright light—the key to resetting your body clock.</li>
            <li><strong>Gradual Sleep Shifting:</strong> Recommends how to incrementally adjust your bedtime to align with the new time zone without overwhelming your system.</li>
            <li><strong>Actionable Daily Tips:</strong> Includes guidance on strategic use of caffeine and meal timing to support your adjustment.</li>
            <li><strong>Mobile-First Design:</strong> Easily access your recovery plan on your phone as soon as you land.</li>
          </ul>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Step-by-Step Instructions</h3>
          <ol className="pl-6 list-decimal">
            <li><strong>Enter Travel Details:</strong> Select your travel direction (East or West) and the number of time zones you will cross.</li>
            <li><strong>Provide Departure Info:</strong> Input your departure date and time.</li>
            <li><strong>Select Your Chronotype:</strong> Choose the sleep preference that best describes you. If you're unsure, take our <Link href="/circadian-rhythm-calculator">Circadian Rhythm Quiz</Link>.</li>
            <li><strong>Generate Your Plan:</strong> Click the "Generate Adjustment Plan" button.</li>
            <li><strong>Review the Daily Guide:</strong> The tool will display a day-by-day plan with specific advice for light exposure and sleep schedule adjustments. Follow this guide starting from your arrival day.</li>
          </ol>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Worked Examples</h3>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 1: New York to Paris (Eastward)</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A "Hummingbird" chronotype is traveling from New York to Paris, crossing <strong>6 time zones eastward</strong>.</p>
              <p><strong>Inputs:</strong> Direction = East, Time Zones = 6, Chronotype = Hummingbird.</p>
              <p><strong>Calculation & Results:</strong> The calculator estimates a recovery period of approximately <strong>6 days</strong>. The plan for Day 1 would include:</p>
              <ul className="pl-6 list-disc">
                  <li><strong>Morning:</strong> Get outside for bright sunlight as soon as you wake up. This helps advance your body clock.</li>
                  <li><strong>Afternoon:</strong> Wear sunglasses if you're outside to avoid afternoon light, which can delay your clock adjustment.</li>
                  <li><strong>Evening:</strong> Aim for a bedtime that is one hour earlier than your body feels ready for.</li>
              </ul>
              <p className="mt-2">This structured approach helps the traveler adjust far more quickly than just randomly trying to adapt.</p>
            </CardContent>
          </Card>
          <Card className="my-4">
            <CardHeader><CardTitle>Example 2: London to San Francisco (Westward)</CardTitle></CardHeader>
            <CardContent>
              <p><strong>Scenario:</strong> A "Night Owl" is flying from London to San Francisco, crossing <strong>8 time zones westward</strong>.</p>
              <p><strong>Inputs:</strong> Direction = West, Time Zones = 8, Chronotype = Night Owl.</p>
              <p><strong>Calculation & Results:</strong> Westward travel is easier. The base recovery is ~5-6 days (8 / 1.5). Since the user is a Night Owl (who adapt better to westward travel), the calculator shortens this to about <strong>4-5 days</strong>. The plan for Day 1 would advise:</p>
              <ul className="pl-6 list-disc">
                  <li><strong>Morning:</strong> Avoid bright light for the first few hours after waking. Wear sunglasses if outside. This prevents your clock from shifting too early.</li>
                  <li><strong>Afternoon/Evening:</strong> Get as much bright light as possible in the late afternoon and early evening to help delay your body clock.</li>
                  <li><strong>Evening:</strong> Stay up until a reasonable local bedtime (e.g., 10 PM), even if you're tired. A small coffee around 4 PM might be suggested to help. Check our <Link href="/caffeine-cutoff-calculator">Caffeine Cutoff Calculator</Link> for advice.</li>
              </ul>
              <p className="mt-2">This helps the Night Owl leverage their natural tendencies to speed up recovery.</p>
            </CardContent>
          </Card>
          
          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Real-Life Use Cases</h3>
          <p>
            The Jet Lag Recovery Calculator is an indispensable tool for international travelers, whether for business or pleasure. For business travelers, its primary use case is performance optimization. Arriving for a critical meeting while your brain is still on a different continent's time can be disastrous. By following a personalized adjustment plan starting the day of arrival, a businessperson can significantly reduce the period of cognitive impairment, ensuring they are sharp and focused when it matters most. The clear, daily instructions remove the mental burden of figuring out how to adapt, allowing them to focus on their work.
          </p>
          <p className="mt-4">
          For leisure travelers, the calculator is a vacation-saver. The first few days of a trip are often lost to a zombie-like state of fatigue. This tool helps you reclaim that time. By front-loading the adjustment process, you can start enjoying your destination from day one. It's particularly useful for families traveling with children. Parents can generate a plan and use it to guide their children's schedules, helping to manage crankiness and get everyone on local time faster. For athletes traveling to competitions, a disciplined approach to circadian rhythm adjustment is a known competitive advantage, and this calculator provides the framework for that discipline. By managing light exposure and sleep timing, athletes can ensure their bodies are physically ready to perform at their peak.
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
                <TableCell><strong>You feel exhausted upon arrival.</strong></TableCell>
                <TableCell>If you absolutely must sleep, take a short <strong>power nap</strong> (20-30 minutes). Avoid long naps, as they can prevent you from sleeping at night and will anchor your body clock to your old time zone. Use our <Link href="/nap-duration-calculator">Nap Duration Calculator</Link>.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You're wide awake at 2 AM in the new time zone.</strong></TableCell>
                <TableCell>Do not turn on bright lights or look at your phone. Keep the room as dark as possible. Try reading a book in very dim light. If you're still awake after 20-30 minutes, get out of bed and do a quiet activity in another dark room until you feel sleepy again.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You're starving at odd hours.</strong></TableCell>
                <TableCell>Your digestive system is also on a clock. Try to switch to local meal times as quickly as possible. Eat light, easily digestible meals. This helps send signals to your body that it's in a new time zone.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><strong>You can't get access to outdoor light.</strong></TableCell>
                <TableCell>If you're stuck indoors, use any available bright indoor light. Sit near a window. A portable light therapy lamp can also be a very effective tool for frequent travelers.</TableCell>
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
                <TableCell>Taking a Long Nap on Arrival Day</TableCell>
                <TableCell>You feel exhausted and think a 3-hour nap will "recharge" you.</TableCell>
                <TableCell>This is the most common and damaging mistake. A long nap in the middle of the new "day" deeply reinforces your old time zone. It will make it nearly impossible to sleep at the new local bedtime. If you must nap, keep it under 30 minutes.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Using Alcohol as a Sleep Aid</TableCell>
                <TableCell>You have a drink on the plane or before bed to help you "pass out."</TableCell>
                <TableCell>While alcohol can induce sleep, it severely fragments the sleep you get, especially in the second half of the night. This leads to non-restorative sleep and will make your jet lag feel much worse.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ignoring the Light Exposure Rules</TableCell>
                <TableCell>You feel tired, so you stay inside in a dim hotel room all day.</TableCell>
                <TableCell>Light is the master switch for your body clock. You MUST follow the light exposure and avoidance protocol from the calculator. Forcing yourself to go outside for a walk at the recommended time is the fastest way to adjust.</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Pro Tips & Expert Insights</h3>
          <p>
          As a sleep strategist, I advise clients to start their adjustment even before they fly. A pro tip is to begin shifting your bedtime by 30-60 minutes per night towards your destination's time zone for 2-3 nights before your trip. The calculator's plan is your guide upon arrival, but this pre-adjustment gives you a head start. Another expert insight is to set your watch to the destination time as soon as you board the plane. This psychological trick helps you start thinking and acting in the new time zone immediately. Try to sleep on the plane only if it is nighttime at your destination. Finally, upon arrival, immediately engage with the local schedule. If it's daytime, get outside. If it's evening, eat a light dinner. This immersion is a powerful signal to your brain that it's time to adapt.
          </p>

          <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it better to travel east or west?</AccordionTrigger>
              <AccordionContent>
                For most people, traveling west is significantly easier. Your body's natural circadian rhythm is slightly longer than 24 hours, so it's easier to delay your bedtime (traveling west) than to advance it (traveling east).
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Does melatonin help with jet lag?</AccordionTrigger>
              <AccordionContent>
                Melatonin can be an effective tool for shifting your sleep schedule, but timing is critical. Taken at the wrong time, it can make jet lag worse. Generally, for eastward travel, you'd take it in the evening of your destination time. For westward travel, it's less effective. Always use a low dose (0.5mg - 3mg) and consult a doctor, as melatonin is a hormone.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What about short trips of 1-2 days?</AccordionTrigger>
              <AccordionContent>
                For a very short trip across many time zones, it's often better *not* to fully adjust. Try to stick to your home schedule as much as possible for sleep and meals, and use strategic naps and caffeine to manage your waking hours.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How does my chronotype affect my recovery?</AccordionTrigger>
              <AccordionContent>
                "Morning Larks" find it easier to adapt when traveling east because their body is already inclined to wake up and go to bed earlier. "Night Owls" adapt more easily when traveling west because they are naturally better at delaying their sleep schedule. Our calculator factors this in for a more accurate recovery estimate. You can discover your chronotype with our <Link href="/circadian-rhythm-calculator">quiz</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Should I eat on the plane?</AccordionTrigger>
              <AccordionContent>
                Timing your meals is another cue for your body clock. A good strategy is to eat a light meal on the plane and then wait to eat your next main meal at the appropriate local time in your destination. Fasting for the duration of a long flight is another advanced strategy some travelers use.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <h3 className="mt-8 mb-4 text-2xl font-bold font-headline">Related Tools & Articles</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                  <CardHeader><CardTitle>Related Tools</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li><Link href="/circadian-rhythm-calculator">Circadian Rhythm Calculator</Link></li>
                          <li><Link href="/nap-duration-calculator">Nap Duration Calculator</Link></li>
                          <li><Link href="/ideal-bedtime-calculator">Ideal Bedtime Calculator</Link></li>
                          <li><Link href="/caffeine-cutoff-calculator">Caffeine Cutoff Calculator</Link></li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle>Recommended Articles</CardTitle></CardHeader>
                  <CardContent>
                      <ul className="pl-6 list-disc">
                          <li>A Science-Backed Guide to Conquering Jet Lag</li>
                          <li>The Role of Light Exposure in Setting Your Body Clock</li>
                          <li>How Your Chronotype Affects Travel Recovery</li>
                      </ul>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </>
  );
}
