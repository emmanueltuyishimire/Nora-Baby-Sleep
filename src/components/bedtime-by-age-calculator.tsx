'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const bedtimeData = [
  { age: "0-3 months", totalSleep: "14-17 hours", bedtime: "Varies, often 9-10 PM" },
  { age: "4-6 months", totalSleep: "12-16 hours", bedtime: "6:00 PM - 7:30 PM" },
  { age: "7-12 months", totalSleep: "12-15 hours", bedtime: "6:00 PM - 7:30 PM" },
  { age: "1-2 years", totalSleep: "11-14 hours", bedtime: "6:30 PM - 8:00 PM" },
  { age: "3-5 years", totalSleep: "10-13 hours", bedtime: "7:00 PM - 8:30 PM" },
  { age: "6-12 years", totalSleep: "9-12 hours", bedtime: "7:30 PM - 9:00 PM" },
  { age: "13-18 years", totalSleep: "8-10 hours", bedtime: "8:30 PM - 10:00 PM" },
];

export function BedtimeByAgeCalculator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended Bedtimes by Age</CardTitle>
        <CardDescription>
          This table provides general, evidence-based recommendations for bedtimes and total sleep needs. Use these as a starting point and adjust based on your child's individual needs and wake-up times.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Age Group</TableHead>
              <TableHead>Total Daily Sleep Needed</TableHead>
              <TableHead>Typical Bedtime Window</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bedtimeData.map((row) => (
              <TableRow key={row.age}>
                <TableCell className="font-medium">{row.age}</TableCell>
                <TableCell>{row.totalSleep}</TableCell>
                <TableCell className="font-bold text-primary">{row.bedtime}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
         <p className="pt-4 text-xs text-center text-muted-foreground">
            For a precise bedtime based on your child's wake-up time, use our <a href="/ideal-bedtime-calculator" className="underline">Ideal Bedtime Calculator</a>.
        </p>
      </CardContent>
    </Card>
  );
}
