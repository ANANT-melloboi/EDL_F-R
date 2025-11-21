'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableCaption } from '@/components/ui/table';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Legend } from 'recharts';

const chartData = [
  { epoch: '1', training: 0.35, validation: 0.32, trainLoss: 1.8, valLoss: 1.85 },
  { epoch: '5', training: 0.58, validation: 0.55, trainLoss: 1.2, valLoss: 1.25 },
  { epoch: '10', training: 0.72, validation: 0.68, trainLoss: 0.8, valLoss: 0.9 },
  { epoch: '15', training: 0.81, validation: 0.75, trainLoss: 0.5, valLoss: 0.7 },
  { epoch: '20', training: 0.88, validation: 0.82, trainLoss: 0.3, valLoss: 0.5 },
  { epoch: '25', training: 0.92, validation: 0.85, trainLoss: 0.2, valLoss: 0.4 },
  { epoch: '30', training: 0.95, validation: 0.87, trainLoss: 0.15, valLoss: 0.35 },
];

const chartConfig = {
  training: {
    label: 'Training Accuracy',
    color: 'hsl(var(--chart-1))',
  },
  validation: {
    label: 'Validation Accuracy',
    color: 'hsl(var(--chart-2))',
  },
  trainLoss: {
    label: 'Training Loss',
    color: 'hsl(var(--chart-1))',
  },
  valLoss: {
    label: 'Validation Loss',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

const confusionMatrixData = [
  // pred: Ang, Dis, Fea, Hap, Sad, Sur, Neu
  /* Act: Ang */ [67, 1, 5, 2, 8, 3, 14],
  /* Act: Dis */ [2, 78, 2, 1, 3, 1, 13],
  /* Act: Fea */ [8, 3, 62, 4, 10, 8, 5],
  /* Act: Hap */ [1, 0, 1, 95, 1, 1, 1],
  /* Act: Sad */ [10, 2, 12, 3, 65, 2, 6],
  /* Act: Sur */ [2, 1, 6, 5, 2, 80, 4],
  /* Act: Neu */ [12, 8, 4, 2, 7, 3, 64],
];
const emotions = ['Ang', 'Dis', 'Fea', 'Hap', 'Sad', 'Sur', 'Neu'];

const ModelPerformance = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Model Performance</CardTitle>
        <CardDescription>Accuracy, loss, and confusion matrix analysis.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="accuracy">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="accuracy">Charts</TabsTrigger>
            <TabsTrigger value="matrix">Confusion Matrix</TabsTrigger>
          </TabsList>
          <TabsContent value="accuracy" className="space-y-4">
            <div>
              <h3 className="font-medium text-sm mb-2">Accuracy (Training vs. Validation)</h3>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <LineChart accessibilityLayer data={chartData} margin={{ top: 20, left: 0, right: 20 }}>
                  <CartesianGrid vertical={false} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `${value * 100}%`} domain={[0, 1]} />
                  <XAxis dataKey="epoch" tickLine={false} axisLine={false} tickMargin={8} padding={{left: 20}}/>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                  <Legend />
                  <Line dataKey="training" type="monotone" stroke="var(--color-training)" strokeWidth={2} dot={false} name="Training" />
                  <Line dataKey="validation" type="monotone" stroke="var(--color-validation)" strokeWidth={2} dot={false} name="Validation" />
                </LineChart>
              </ChartContainer>
            </div>
            <div>
              <h3 className="font-medium text-sm mb-2">Loss (Training vs. Validation)</h3>
               <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <LineChart accessibilityLayer data={chartData} margin={{ top: 20, left: 0, right: 20 }}>
                  <CartesianGrid vertical={false} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <XAxis dataKey="epoch" tickLine={false} axisLine={false} tickMargin={8} padding={{left: 20}} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                  <Legend />
                  <Line dataKey="trainLoss" type="monotone" stroke="var(--color-trainLoss)" strokeWidth={2} dot={false} name="Training" />
                  <Line dataKey="valLoss" type="monotone" stroke="var(--color-valLoss)" strokeWidth={2} dot={false} name="Validation" />
                </LineChart>
              </ChartContainer>
            </div>
          </TabsContent>
          <TabsContent value="matrix">
            <div className="overflow-x-auto">
            <Table>
                <TableCaption>Confusion matrix of emotion predictions (Predicted vs. Actual).</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[100px]"></TableHead>
                        {emotions.map(e => <TableHead key={e} className="text-center font-bold">{e}</TableHead>)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {confusionMatrixData.map((row, i) => (
                        <TableRow key={emotions[i]}>
                            <TableCell className="font-bold">{emotions[i]}</TableCell>
                            {row.map((val, j) => (
                                <TableCell key={`${i}-${j}`} className={`text-center text-sm ${i === j ? 'font-bold bg-primary/20 text-primary-foreground' : ''}`}>{val}</TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ModelPerformance;
