'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateLearningPath, type GenerateLearningPathOutput } from '@/ai/flows/generate-learning-path';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Bot, GitNetwork, Video, BookOpen, ClipboardCheck, Clock } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  courseDescription: z.string().min(20, 'Please provide a more detailed course description.'),
});

type FormValues = z.infer<typeof formSchema>;

const contentIcons: { [key: string]: React.ReactNode } = {
  video: <Video className="h-5 w-5 text-primary" />,
  exercise: <BookOpen className="h-5 w-5 text-accent" />,
  assessment: <ClipboardCheck className="h-5 w-5 text-green-500" />,
};

export default function PathsPage() {
  const [learningPath, setLearningPath] = useState<GenerateLearningPathOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      courseDescription: 'A beginner-friendly course on differential calculus, covering limits, derivatives, and their applications in the real world. The course should include videos for concepts, exercises for practice, and assessments to test knowledge.',
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setLearningPath(null);
    try {
      const result = await generateLearningPath(values);
      setLearningPath(result);
    } catch (error) {
      console.error('Error generating learning path:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate learning path. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning Path Generator"
        description="Use AI to automatically create structured learning paths for new courses."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Course Details</CardTitle>
            <CardDescription>Describe the course to generate a path.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="courseDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., An introductory course to Python programming..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Generating...' : 'Generate Learning Path'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Generated Path</CardTitle>
            <CardDescription>The structured learning path will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {loading && (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4 rounded-md border p-4">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {learningPath && !loading && (
              <Accordion type="single" collapsible className="w-full">
                {learningPath.learningPath.map((step, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-3">
                         {contentIcons[step.contentType] || <GitNetwork className="h-5 w-5 text-muted-foreground" />}
                        <span className="text-left font-medium">{step.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-3 text-muted-foreground">{step.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3" />
                            <span>{step.estimatedDuration}</span>
                        </div>
                         <div className="flex items-center gap-1.5">
                            {contentIcons[step.contentType]}
                            <span className="capitalize">{step.contentType}</span>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
            {!learningPath && !loading && (
              <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/50 p-8 text-center">
                <Bot className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                  AI-generated learning paths await your command.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
