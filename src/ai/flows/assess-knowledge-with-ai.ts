'use server';
/**
 * @fileOverview Assesses user knowledge using AI to select appropriate questions.
 *
 * - assessKnowledge - A function to initiate the knowledge assessment flow.
 * - AssessKnowledgeInput - The input type for the assessKnowledge function.
 * - AssessKnowledgeOutput - The return type for the assessKnowledge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessKnowledgeInputSchema = z.object({
  testContent: z
    .string()
    .describe(
      'The content of the knowledge test, including questions and possible answers.'
    ),
  userKnowledgeLevel: z
    .string()
    .describe(
      'The self-assessed knowledge level of the user (e.g., beginner, intermediate, expert).'
    ),
});
export type AssessKnowledgeInput = z.infer<typeof AssessKnowledgeInputSchema>;

const AssessKnowledgeOutputSchema = z.object({
  selectedQuestions: z
    .array(z.string())
    .describe(
      'A list of questions selected by the AI, tailored to the user knowledge level.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI reasoning for selecting these particular questions, given the user knowledge level and test content.'
    ),
});
export type AssessKnowledgeOutput = z.infer<typeof AssessKnowledgeOutputSchema>;

export async function assessKnowledge(input: AssessKnowledgeInput): Promise<AssessKnowledgeOutput> {
  return assessKnowledgeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessKnowledgePrompt',
  input: {schema: AssessKnowledgeInputSchema},
  output: {schema: AssessKnowledgeOutputSchema},
  prompt: `You are an AI assistant designed to create tailored knowledge assessments.

You will receive the content of a knowledge test and the self-assessed knowledge level of the user.
Based on this information, you will select a subset of questions from the test that are appropriate for the user's level.

Test Content:
{{{testContent}}}

User Knowledge Level: {{{userKnowledgeLevel}}}

Reasoning: Explain why these questions are appropriate for the user's level.
Selected Questions: A list of questions tailored to the user knowledge level.`,
});

const assessKnowledgeFlow = ai.defineFlow(
  {
    name: 'assessKnowledgeFlow',
    inputSchema: AssessKnowledgeInputSchema,
    outputSchema: AssessKnowledgeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
