'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Info } from 'lucide-react';
import { Label } from '@/components/ui/label';

const bedtimeData = {
  "Newborns (0-3 months)": {
    totalSleep: "14-17 hours",
    bedtime: "Varies, often late (9-11 PM)",
    advice: "Newborns don't have a set circadian rhythm. Focus on total sleep in 24 hours. Bedtime will be irregular and late initially, and that's normal."
  },
  "Infants (4-6 months)": {
    totalSleep: "12-16 hours",
    bedtime: "6:00 PM - 7:30 PM",
    advice: "Your baby's circadian rhythm is developing. An early bedtime is crucial to prevent overtiredness and improve night sleep. This is the ideal time to establish a calming bedtime routine."
  },
  "Infants (7-12 months)": {
    totalSleep: "12-15 hours",
    bedtime: "6:30 PM - 7:30 PM",
    advice: "A consistent, early bedtime is key. At this age, separation anxiety can emerge, so a predictable bedtime routine provides security and helps them wind down."
  },
  "Toddlers (1-2 years)": {
    totalSleep: "11-14 hours",
    bedtime: "7:00 PM - 8:00 PM",
    advice: "As they transition from two naps to one, bedtime might need to be adjusted earlier on some days. Bedtime resistance is common; stick to your routine firmly but lovingly."
  },
  "Preschoolers (3-5 years)": {
    totalSleep: "10-13 hours",
    bedtime: "7:00 PM - 8:30 PM",
    advice: "On days they skip their nap, an earlier bedtime (as early as 6:30 PM) is essential to prevent meltdowns. Imagination is blooming, so watch out for bedtime fears."
  },
  "School-Age (6-12 years)": {
    totalSleep: "9-12 hours",
    bedtime: "7:30 PM - 9:00 PM",
    advice: "A consistent bedtime supports school performance and mood regulation. Screen time before bed can be a major obstacle, so aim for a screen-free hour before sleep."
  },
  "Teenagers (13-18 years)": {
    totalSleep: "8-10 hours",
    bedtime: "9:00 PM - 10:30 PM",
    advice: "Teens experience a natural shift to a later sleep schedule, but still need significant rest. Encourage a consistent bedtime to balance school demands and their social lives."
  },
};

type AgeGroup = keyof typeof bedtimeData;

export function BedtimeByAgeCalculator() {
  const [selectedAge, setSelectedAge] = useState<AgeGroup>("Infants (4-6 months)");

  const selectedData = bedtimeData[selectedAge];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended Bedtime by Age</CardTitle>
        <CardDescription>
          Select an age group to see the evidence-based recommendations and expert advice for bedtime and total sleep needs.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <Label id="age-group-label" htmlFor="age-group-select">Select Age Group</Label>
            <Select onValueChange={(value: AgeGroup) => setSelectedAge(value)} defaultValue={selectedAge}>
                <SelectTrigger id="age-group-select" aria-labelledby='age-group-label' className="w-full mt-1">
                    <User className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Select an age group" />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(bedtimeData).map(group => (
                    <SelectItem key={group} value={group}>{group}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        {selectedData && (
          <div className="space-y-4 animate-in fade-in-0 duration-500">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-4 rounded-lg bg-accent">
                    <p className="text-sm text-muted-foreground">Typical Bedtime Window</p>
                    <p className="text-3xl font-bold text-primary">{selectedData.bedtime}</p>
                </div>
                 <div className="p-4 rounded-lg bg-accent">
                    <p className="text-sm text-muted-foreground">Total Daily Sleep Needed</p>
                    <p className="text-3xl font-bold text-primary">{selectedData.totalSleep}</p>
                </div>
             </div>
             <div className="p-4 text-left border-l-4 rounded-md bg-muted/50 border-primary" role="alert">
                <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 mt-1 text-primary shrink-0"/>
                    <div>
                        <h4 className="font-semibold">Expert Advice</h4>
                        <p className="text-sm text-foreground">{selectedData.advice}</p>
                    </div>
                </div>
             </div>
          </div>
        )}

         <p className="pt-4 text-xs text-center text-muted-foreground">
            For a precise bedtime based on your child's wake-up time, use our <a href="/ideal-bedtime-calculator" className="underline">Ideal Bedtime Calculator</a>.
        </p>
      </CardContent>
    </Card>
  );
}
