'use client';

import {
  assessKnowledge,
  AssessKnowledgeOutput,
} from '@/ai/flows/assess-knowledge-with-ai';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CheckCircle, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  userKnowledgeLevel: z.string().min(1, 'Please select your knowledge level.'),
  testContent: z
    .string()
    .min(50, 'Please provide more test content for the AI to work with.')
    .max(5000, 'Test content is too long.'),
});

type FormData = z.infer<typeof formSchema>;

export default function KnowledgeAssessmentPage() {
  const [isPending, startTransition] = useTransition();
  const [assessment, setAssessment] = useState<AssessKnowledgeOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userKnowledgeLevel: '',
      testContent: '',
    },
  });

  const onSubmit = (data: FormData) => {
    setError(null);
    setAssessment(null);
    startTransition(async () => {
      try {
        const result = await assessKnowledge(data);
        setAssessment(result);
      } catch (e) {
        setError('Failed to generate assessment. Please try again.');
        console.error(e);
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          AI Knowledge Assessment
        </h1>
        <p className="text-muted-foreground">
          Generate a tailored quiz based on provided content and your knowledge level.
        </p>
      </div>

      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Create Your Assessment</CardTitle>
              <CardDescription>
                Paste your study material or question bank, and let the AI select the right questions for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="userKnowledgeLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Knowledge Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="testContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Test Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your questions, topics, or study material here..."
                        className="min-h-[200px] font-mono text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide a list of questions or a block of text for the AI to analyze.
                    </FormDescription>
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
                    Assessing...
                  </>
                ) : (
                  'Generate Assessment'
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
          <CardContent className="space-y-4">
            <div className="h-4 w-3/4 rounded bg-muted"></div>
            <div className="h-4 w-5/6 rounded bg-muted"></div>
             <Separator className="my-4" />
            <div className="h-6 w-1/3 rounded bg-muted"></div>
            <div className="h-4 w-full rounded bg-muted mt-4"></div>
            <div className="h-4 w-full rounded bg-muted mt-2"></div>
          </CardContent>
         </Card>
      )}

      {error && <p className="text-destructive">{error}</p>}

      {assessment && (
        <Card>
          <CardHeader>
            <CardTitle>Your Custom Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">AI Reasoning</h3>
              <p className="text-muted-foreground text-sm p-4 bg-muted/50 rounded-lg border">
                {assessment.reasoning}
              </p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold mb-4">Selected Questions</h3>
              <ul className="space-y-3">
                {assessment.selectedQuestions.map((q, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
