'use server';
/**
 * @fileOverview AI agent for generating personalized learning recommendations.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized learning recommendations for a student.
 * - GeneratePersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - GeneratePersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRecommendationsInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  learningHistory: z.string().describe('The learning history of the student.'),
  performanceData: z.string().describe('The performance data of the student.'),
  currentCourse: z.string().describe('The current course the student is taking.'),
});
export type GeneratePersonalizedRecommendationsInput = z.infer<typeof GeneratePersonalizedRecommendationsInputSchema>;

const GeneratePersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of personalized learning recommendations.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});
export type GeneratePersonalizedRecommendationsOutput = z.infer<typeof GeneratePersonalizedRecommendationsOutputSchema>;

export async function generatePersonalizedRecommendations(
  input: GeneratePersonalizedRecommendationsInput
): Promise<GeneratePersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedRecommendationsPrompt',
  input: {schema: GeneratePersonalizedRecommendationsInputSchema},
  output: {schema: GeneratePersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI-powered tutoring system that provides personalized learning recommendations to students.

  Based on the student's learning history, performance data, and current course, provide a list of personalized learning recommendations.
  Explain the reasoning behind each recommendation.

  Student ID: {{{studentId}}}
  Learning History: {{{learningHistory}}}
  Performance Data: {{{performanceData}}}
  Current Course: {{{currentCourse}}}

  Format the output as a JSON object with "recommendations" (an array of strings) and "reasoning" (a string).
`,
});

const generatePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationsFlow',
    inputSchema: GeneratePersonalizedRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
