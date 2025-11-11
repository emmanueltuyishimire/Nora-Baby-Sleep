'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, Line } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface SleepChartProps {
  data: { day: string; slept: number; target: number }[];
}

export function SleepChart({ data }: SleepChartProps) {
  if (!data || data.length === 0) {
    return null;
  }
  
  const chartConfig = {
    slept: {
      label: "Hours Slept",
      color: "hsl(var(--primary))",
    },
    target: {
      label: "Target Sleep",
      color: "hsl(var(--foreground))",
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Sleep Analysis</CardTitle>
        <CardDescription>Your sleep duration compared to your daily target.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis unit="h" tickLine={false} axisLine={false} tickMargin={8} />
              <Tooltip cursor={{ fill: 'hsl(var(--accent))' }} content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="slept" fill="var(--color-slept)" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="target" stroke="var(--color-target)" strokeWidth={2} dot={false} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
