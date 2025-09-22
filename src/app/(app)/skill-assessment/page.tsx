'use client';

import {
  assessSkillsWithAI,
  AssessSkillsWithAIOutput,
} from '@/ai/flows/assess-skills-with-ai';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useTransition, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  skillAssessmentContent: z
    .string()
    .min(50, 'Please provide more content for the AI to work with.')
    .max(5000, 'Content is too long.'),
  userCognitiveAbilities: z
    .string()
    .min(20, 'Please describe the user abilities in more detail.')
    .max(1000, 'Description is too long.'),
  numberOfQuestions: z.coerce.number().min(1).max(20),
});

type FormData = z.infer<typeof formSchema>;

const sampleIQQuestions = [
  "Which number should come next in the pattern? 1, 4, 9, 16, ?",
  "If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies?",
  "A man has a wolf, a goat, and a cabbage. He must cross a river with a boat that can only carry him and one other item. How does he get all three across without anything being eaten?",
  "What is the missing number in the sequence: 5, 10, 19, 32, 49, ?",
  "Rearrange the letters 'R A L G N E' to form a word for a country.",
];

export default function SkillAssessmentPage() {
  const [isPending, startTransition] = useTransition();
  const [assessment, setAssessment] = useState<AssessSkillsWithAIOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [randomQuestion, setRandomQuestion] = useState('');

  useEffect(() => {
    setRandomQuestion(sampleIQQuestions[Math.floor(Math.random() * sampleIQQuestions.length)]);
  }, []);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skillAssessmentContent: '',
      userCognitiveAbilities: '',
      numberOfQuestions: 5,
    },
  });

  useEffect(() => {
    form.setValue('skillAssessmentContent', `Sample IQ Questions: ${randomQuestion}. Topics: Logic Puzzles (easy, medium, hard), Spatial Reasoning (2D, 3D), Verbal Analogies...`);
  }, [form, randomQuestion]);

  const onSubmit = (data: FormData) => {
    setError(null);
    setAssessment(null);
    startTransition(async () => {
      try {
        const result = await assessSkillsWithAI(data);
        setAssessment(result);
      } catch (e) {
        setError('Failed to generate skill assessment. Please try again.');
        console.error(e);
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          AI Skill Assessment
        </h1>
        <p className="text-muted-foreground">
          Create a skill assessment based on content and user cognitive abilities.
        </p>
      </div>

      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Build a Skill Test</CardTitle>
              <CardDescription>
                Provide the source material and a description of the user's cognitive profile to generate a targeted test.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="skillAssessmentContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skill Assessment Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Topics: Logic Puzzles (easy, medium, hard), Spatial Reasoning (2D, 3D), Verbal Analogies..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe the topics, question types, and difficulty levels available. This field is pre-filled with a random sample IQ question to ensure variability.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="userCognitiveAbilities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User's Cognitive Abilities</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Strong in logical deduction but shows weakness in spatial reasoning. Excels at tasks requiring attention to detail."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                     <FormDescription>
                      Based on previous tests or observations, describe the user's strengths and weaknesses.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="numberOfQuestions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Questions</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" max="20" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Skill Test'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {isPending && (
         <Card className="animate-pulse">
           <CardHeader>
            <div className="h-6 w-1/2 rounded bg-muted"></div>
           </CardHeader>
           <CardContent>
            <div className="space-y-3">
              <div className="h-5 w-full rounded bg-muted"></div>
              <div className="h-5 w-5/6 rounded bg-muted"></div>
              <div className="h-5 w-full rounded bg-muted"></div>
              <div className="h-5 w-3/4 rounded bg-muted"></div>
            </div>
           </CardContent>
         </Card>
      )}

      {error && <p className="text-destructive">{error}</p>}

      {assessment && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Skill Assessment</CardTitle>
            <CardDescription>
              The following questions have been selected to assess the specified skills.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {assessment.selectedQuestions.map((q, index) => (
                <li key={index}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-grow">
                      <p className="font-medium">Question {index + 1}</p>
                      <p className="text-muted-foreground">{q}</p>
                    </div>
                  </div>
                  {index < assessment.selectedQuestions.length - 1 && <Separator className="mt-4" />}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
