'use server';

/**
 * @fileOverview Predicts student academic performance based on learning data.
 *
 * - predictStudentPerformance - Predicts student academic performance.
 * - PredictStudentPerformanceInput - The input type for the predictStudentPerformance function.
 * - PredictStudentPerformanceOutput - The return type for the predictStudentPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictStudentPerformanceInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  quizResults: z.array(z.number()).describe('An array of quiz results for the student.'),
  timeSpentOnTasks: z.number().describe('The total time spent on learning tasks by the student (in minutes).'),
  learningBehaviors: z.string().describe('A description of the student learning behaviors and habits.'),
  engagementPatterns: z.string().describe('A description of the student engagement patterns in the course.'),
});

export type PredictStudentPerformanceInput = z.infer<typeof PredictStudentPerformanceInputSchema>;

const PredictStudentPerformanceOutputSchema = z.object({
  predictedPerformance: z.string().describe('The predicted academic performance of the student.'),
  riskIndicators: z.string().describe('Highlights of risk indicators for underperformance.'),
  insights: z.string().describe('Machine-learning generated insights about the student performance.'),
});

export type PredictStudentPerformanceOutput = z.infer<typeof PredictStudentPerformanceOutputSchema>;

export async function predictStudentPerformance(input: PredictStudentPerformanceInput): Promise<PredictStudentPerformanceOutput> {
  return predictStudentPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStudentPerformancePrompt',
  input: {schema: PredictStudentPerformanceInputSchema},
  output: {schema: PredictStudentPerformanceOutputSchema},
  prompt: `You are an AI assistant that predicts student academic performance.

  Analyze the following student data to predict their performance, identify risk indicators,
  and provide insights:

  Student ID: {{{studentId}}}
  Quiz Results: {{{quizResults}}}
  Time Spent on Tasks: {{{timeSpentOnTasks}}} minutes
  Learning Behaviors: {{{learningBehaviors}}}
  Engagement Patterns: {{{engagementPatterns}}}

  Based on this data, provide a comprehensive prediction of the student\'s academic performance,
  highlight any risk indicators for underperformance, and offer machine-learning generated insights.
  Pay close attention to patterns in quiz results, time spent on tasks, learning behaviors, and engagement levels.
  Output the prediction in a structured format.
  `,
});

const predictStudentPerformanceFlow = ai.defineFlow(
  {
    name: 'predictStudentPerformanceFlow',
    inputSchema: PredictStudentPerformanceInputSchema,
    outputSchema: PredictStudentPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
