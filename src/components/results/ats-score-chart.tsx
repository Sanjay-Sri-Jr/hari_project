'use client';

import {
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Gauge } from 'lucide-react';

interface AtsScoreChartProps {
  score: number;
}

export default function AtsScoreChart({ score }: AtsScoreChartProps) {
    const scoreColor =
    score > 85
      ? 'hsl(var(--chart-1))'
      : score > 70
      ? 'hsl(var(--chart-2))'
      : 'hsl(var(--destructive))';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gauge className="w-6 h-6" />
          <span>ATS Compatibility Score</span>
        </CardTitle>
        <CardDescription>
            Your resume's estimated performance with Applicant Tracking Systems.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[200px] flex items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="80%"
              outerRadius="100%"
              data={[{ value: score }]}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background={{ fill: 'hsl(var(--muted))' }}
                dataKey="value"
                cornerRadius={10}
                angleAxisId={0}
                fill={scoreColor}
              />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-5xl font-bold font-headline"
              style={{ color: scoreColor }}
            >
              {score}
            </span>
            <span className="text-sm text-muted-foreground">out of 100</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
