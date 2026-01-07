'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { predictStudentPerformance, type PredictStudentPerformanceOutput } from '@/ai/flows/predict-student-performance';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Bot, Zap, Activity } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required.'),
  quizResults: z.string().min(1, 'Quiz results are required. e.g., 85,90,72'),
  timeSpentOnTasks: z.coerce.number().min(0, 'Time must be a positive number.'),
  learningBehaviors: z.string().min(10, 'Describe learning behaviors.'),
  engagementPatterns: z.string().min(10, 'Describe engagement patterns.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function PerformancePage() {
  const [prediction, setPrediction] = useState<PredictStudentPerformanceOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentId: 'STUDENT_007',
      quizResults: '85, 92, 78, 65, 88',
      timeSpentOnTasks: 320,
      learningBehaviors: 'Consistently reviews materials before quizzes, but sometimes rushes through video content. Asks clarifying questions in forums.',
      engagementPatterns: 'Active in the first half of the week, with engagement dropping off towards the weekend. Participates in 2/3 of live sessions.',
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setPrediction(null);
    try {
      const parsedQuizResults = values.quizResults.split(',').map(s => Number(s.trim()));
      const result = await predictStudentPerformance({
        ...values,
        quizResults: parsedQuizResults,
      });
      setPrediction(result);
    } catch (error) {
      console.error('Error predicting performance:', error);
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not generate student performance prediction. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance Prediction"
        description="Use AI to predict student academic performance and identify risks."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Student Data Input</CardTitle>
            <CardDescription>Enter the student's data to generate a prediction.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student ID</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., STUDENT_123" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quizResults"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quiz Results (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 85, 90, 72" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="timeSpentOnTasks"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time Spent on Tasks (minutes)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 320" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="learningBehaviors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Learning Behaviors</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe student's learning habits..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="engagementPatterns"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Engagement Patterns</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe student's engagement in the course..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Analyzing...' : 'Predict Performance'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>AI-Generated Insights</CardTitle>
            <CardDescription>Results will appear here after analysis.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {loading && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                </div>
                 <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
                 <div className="space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                   <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            )}
            {prediction && !loading && (
              <div className="space-y-6 text-sm">
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Activity className="text-primary"/> Predicted Performance</h3>
                  <p className="text-muted-foreground">{prediction.predictedPerformance}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><AlertCircle className="text-destructive"/> Risk Indicators</h3>
                  <p className="text-muted-foreground">{prediction.riskIndicators}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Zap className="text-accent"/> ML Insights</h3>
                  <p className="text-muted-foreground">{prediction.insights}</p>
                </div>
              </div>
            )}
            {!prediction && !loading && (
              <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/50 p-8 text-center">
                <Bot className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  AI insights are waiting to be uncovered.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
