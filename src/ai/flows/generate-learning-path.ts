'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating learning paths for new courses.
 *
 * It includes:
 * - generateLearningPath - A function that generates a learning path for a given course description.
 * - GenerateLearningPathInput - The input type for the generateLearningPath function.
 * - GenerateLearningPathOutput - The output type for the generateLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLearningPathInputSchema = z.object({
  courseDescription: z
    .string()
    .describe('A detailed description of the course for which to generate a learning path.'),
});
export type GenerateLearningPathInput = z.infer<typeof GenerateLearningPathInputSchema>;

const LearningPathStepSchema = z.object({
  title: z.string().describe('The title of the learning path step.'),
  description: z.string().describe('A brief description of the step.'),
  contentType: z.enum(['video', 'exercise', 'assessment']).describe('The type of content for this step.'),
  estimatedDuration: z.string().describe('Estimated duration of the learning path step.'),
});

const GenerateLearningPathOutputSchema = z.object({
  learningPath: z.array(LearningPathStepSchema).describe('A structured learning path for the course.'),
});
export type GenerateLearningPathOutput = z.infer<typeof GenerateLearningPathOutputSchema>;

export async function generateLearningPath(
  input: GenerateLearningPathInput
): Promise<GenerateLearningPathOutput> {
  return generateLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLearningPathPrompt',
  input: {schema: GenerateLearningPathInputSchema},
  output: {schema: GenerateLearningPathOutputSchema},
  prompt: `You are an experienced instructional designer tasked with creating learning paths for new courses.

  Based on the course description provided, generate a structured learning path that includes a series of steps.
  Each step should have a title, a brief description, a content type (video, exercise, or assessment), and an estimated duration.

  Course Description: {{{courseDescription}}}
  `,
});

const generateLearningPathFlow = ai.defineFlow(
  {
    name: 'generateLearningPathFlow',
    inputSchema: GenerateLearningPathInputSchema,
    outputSchema: GenerateLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
