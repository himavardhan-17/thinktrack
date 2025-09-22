'use server';

/**
 * @fileOverview AI flow to suggest relevant educational resources and a career roadmap based on the user's selected exam and current progress.
 *
 * - suggestRelevantResources - A function that suggests educational resources.
 * - SuggestRelevantResourcesInput - The input type for the suggestRelevantResources function.
 * - SuggestRelevantResourcesOutput - The return type for the suggestRelevantResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const SuggestRelevantResourcesInputSchema = z.object({
  examName: z.string().describe('The name of the exam the user is studying for.'),
  quizResult: z
    .array(QuestionAnswerSchema)
    .describe(
      "The user's answers to a short quiz about the subject."
    ),
});

export type SuggestRelevantResourcesInput = z.infer<
  typeof SuggestRelevantResourcesInputSchema
>;

const SuggestedResourceSchema = z.object({
  title: z.string().describe('The title of the resource (course, book, etc.).'),
  description: z.string().describe('A brief description of the resource.'),
  url: z.string().url().describe('The URL of the resource.'),
  relevanceScore: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'A score indicating the relevance of the resource to the user\'s needs (0-1).'
    ),
});

const SuggestRelevantResourcesOutputSchema = z.object({
  skillsToLearn: z.array(z.string()).describe('A prioritized list of skills to learn for the target job or goal.'),
  recommendedResources: z.array(SuggestedResourceSchema).describe('A list of recommended courses, micro-credentials, and books mapped to each skill.'),
  suggestedJobRoles: z.array(z.string()).describe('A list of suggested job roles or career tracks aligned with current market demand.'),
  roadmap: z.string().describe('A brief summary of a timeline or roadmap from the current skill level to job readiness.'),
  // Added for future development based on the new prompt
  // continuousUpdateSuggestions: z.string().describe('AI-based suggestions for updating skills as industry trends evolve.'),
});


export type SuggestRelevantResourcesOutput = z.infer<
  typeof SuggestRelevantResourcesOutputSchema
>;

export async function suggestRelevantResources(
  input: SuggestRelevantResourcesInput
): Promise<SuggestRelevantResourcesOutput> {
  return suggestRelevantResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelevantResourcesPrompt',
  input: {schema: SuggestRelevantResourcesInputSchema},
  output: {schema: SuggestRelevantResourcesOutputSchema},
  prompt: `You are an AI-powered career navigator and personalized skilling assistant. Using advanced AI algorithms, your task is to generate a dynamic, learner-centric roadmap that guides individuals toward future-ready and employable skill sets.

1. **Analyze Learner Profiles Using AI:** Evaluate educational background, prior skills, learning style, career aspirations, and current skill gaps based on the provided exam and quiz results.
2. **Map Skills to Jobs with AI Insights:** Identify trending and in-demand jobs related to the learner’s target exam, highlighting required hard and soft skills.
3. **AI-Driven Learning Pathways:** Recommend adaptive, personalized pathways including online courses, certifications, micro-credentials, books, and tutorials.
4. **Provide Scalable, Personalized Outputs Using AI:** Each learner should receive a unique roadmap with prioritized skills, courses, books, and career steps optimized for employability.

Based on the user's chosen exam and their answers to the quiz, generate the following:

Exam: {{{examName}}}

Quiz Results:
{{#each quizResult}}
Q: {{{this.question}}}
A: {{{this.answer}}}
{{/each}}

Output should include:
- A prioritized list of skills to learn for the target job.
- Recommended courses, micro-credentials, and books mapped to each skill. Each resource needs a title, description, url, and relevanceScore.
- Suggested job roles or career tracks aligned with current market demand.
- A timeline or roadmap from the current skill level to job readiness.
  `,
});

const suggestRelevantResourcesFlow = ai.defineFlow(
  {
    name: 'suggestRelevantResourcesFlow',
    inputSchema: SuggestRelevantResourcesInputSchema,
    outputSchema: SuggestRelevantResourcesOutputSchema,
  },
  async input => {
    // In a real application, you might want to compare the user's answers
    // with the correct answers before sending to the LLM.
    // For this demo, we'll let the LLM infer the user's progress from their raw answers.
    const {output} = await prompt(input);
    return output!;
  }
);
