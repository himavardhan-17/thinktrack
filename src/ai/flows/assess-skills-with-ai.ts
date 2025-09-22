'use server';
/**
 * @fileOverview This file defines a Genkit flow for assessing user skills using AI.
 *
 * - assessSkillsWithAI - A function that initiates the skill assessment process.
 * - AssessSkillsWithAIInput - The input type for the assessSkillsWithAI function.
 * - AssessSkillsWithAIOutput - The return type for the assessSkillsWithAI function, containing the selected questions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessSkillsWithAIInputSchema = z.object({
  skillAssessmentContent: z
    .string()
    .describe('The content of the skill assessment, including question topics and difficulty levels.'),
  userCognitiveAbilities: z
    .string()
    .describe('A description of the user cognitive abilities based on previous tests'),
  numberOfQuestions: z
    .number()
    .default(5)
    .describe('The number of questions to select for the assessment.'),
});

export type AssessSkillsWithAIInput = z.infer<typeof AssessSkillsWithAIInputSchema>;

const AssessSkillsWithAIOutputSchema = z.object({
  selectedQuestions: z.array(z.string()).describe('The selected questions for the skill assessment.'),
});

export type AssessSkillsWithAIOutput = z.infer<typeof AssessSkillsWithAIOutputSchema>;

export async function assessSkillsWithAI(input: AssessSkillsWithAIInput): Promise<AssessSkillsWithAIOutput> {
  return assessSkillsWithAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessSkillsWithAIPrompt',
  input: {schema: AssessSkillsWithAIInputSchema},
  output: {schema: AssessSkillsWithAIOutputSchema},
  prompt: `You are an AI assistant designed to create skill assessments based on provided content.

  Given the following skill assessment content and the user's cognitive abilites, select the most appropriate questions to test the user's level of knowledge.
  You must select exactly {{numberOfQuestions}} questions.

  Skill Assessment Content: {{{skillAssessmentContent}}}
  User Cognitive Abilities: {{{userCognitiveAbilities}}}

  Selected Questions:`, // Ensure the model knows exactly what to output
});

const assessSkillsWithAIFlow = ai.defineFlow(
  {
    name: 'assessSkillsWithAIFlow',
    inputSchema: AssessSkillsWithAIInputSchema,
    outputSchema: AssessSkillsWithAIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
