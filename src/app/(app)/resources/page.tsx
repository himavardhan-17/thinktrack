'use client';

import {
  suggestRelevantResources,
  SuggestRelevantResourcesOutput,
} from '@/ai/flows/suggest-relevant-resources';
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
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { exams, examQuestions } from '@/lib/data';
import { ArrowUpRight, BookOpenText, Briefcase, CheckCircle, Loader2, Milestone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

const questionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string().min(1, 'Please provide an answer.'),
});

const formSchema = z.object({
  examName: z.string().min(1, 'Please select an exam.'),
  quizResult: z.array(questionAnswerSchema),
});

type FormData = z.infer<typeof formSchema>;

export default function ResourcesPage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] =
    useState<SuggestRelevantResourcesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedExam, setSelectedExam] = useState<string>('');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      examName: '',
      quizResult: [],
    },
  });

  const { fields, replace } = useFieldArray({
    control: form.control,
    name: 'quizResult',
  });

  const handleExamChange = (examValue: string) => {
    const exam = exams.find(e => e.value === examValue);
    if (exam) {
      setSelectedExam(examValue);
      form.setValue('examName', exam.label);
      const questions = (examQuestions[examValue] || []).map(q => ({
        question: q.question,
        answer: '',
      }));
      replace(questions);
    } else {
      setSelectedExam('');
      form.setValue('examName', '');
      replace([]);
    }
     setResult(null);
     setError(null);
  };

  const onSubmit = (data: FormData) => {
    setError(null);
    setResult(null);
    startTransition(async () => {
      try {
        const response = await suggestRelevantResources(data);
        setResult(response);
      } catch (e) {
        setError('Failed to generate resources. Please try again.');
        console.error(e);
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Personalized Career Path Generator
        </h1>
        <p className="text-muted-foreground">
          Let our AI build a personalized career and learning roadmap for you.
        </p>
      </div>

      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Check Your Knowledge</CardTitle>
              <CardDescription>
                Select your target exam and answer a few questions to generate your personalized career path.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="w-full max-w-sm">
                <FormLabel>Target Exam / Field</FormLabel>
                <Select onValueChange={handleExamChange} value={selectedExam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your target" />
                    </SelectTrigger>
                  <SelectContent>
                    {exams.map((exam) => (
                      <SelectItem key={exam.value} value={exam.value}>
                        {exam.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                 <FormMessage>
                  {form.formState.errors.examName?.message}
                </FormMessage>
              </div>

              {fields.length > 0 && (
                <div className="space-y-4">
                   <Separator />
                  <h3 className="text-lg font-medium">Knowledge Check</h3>
                  {fields.map((field, index) => (
                    <FormField
                      key={field.id}
                      control={form.control}
                      name={`quizResult.${index}.answer`}
                      render={({ field: answerField }) => (
                        <FormItem>
                          <FormLabel>{`Question ${index + 1}: ${
                            (form.getValues('quizResult') as any)[index].question
                          }`}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Your answer..."
                              {...answerField}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              )}
            </CardContent>
            {fields.length > 0 && (
              <CardFooter>
                <Button type="submit" disabled={isPending}>
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Your Path...
                    </>
                  ) : (
                    'Generate Career Path'
                  )}
                </Button>
              </CardFooter>
            )}
          </form>
        </Form>
      </Card>
      
      {isPending && (
         <div className="space-y-6">
            <Card className="animate-pulse">
               <CardHeader>
                  <div className="h-6 w-1/2 rounded bg-muted"></div>
               </CardHeader>
               <CardContent className="space-y-4">
                  <div className="h-4 w-3/4 rounded bg-muted"></div>
                  <div className="h-4 w-5/6 rounded bg-muted"></div>
               </CardContent>
            </Card>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
               <Card key={i} className="animate-pulse">
               <CardHeader>
                  <div className="h-6 w-3/4 rounded bg-muted"></div>
                  <div className="h-4 w-1/2 rounded bg-muted mt-2"></div>
               </CardHeader>
               <CardContent>
                  <div className="h-4 w-full rounded bg-muted"></div>
                  <div className="h-4 w-full rounded bg-muted mt-2"></div>
                  <div className="h-4 w-5/6 rounded bg-muted mt-2"></div>
               </CardContent>
               <CardFooter>
                  <div className="h-10 w-24 rounded-md bg-muted"></div>
               </CardFooter>
               </Card>
            ))}
            </div>
         </div>
      )}

      {error && <p className="text-destructive">{error}</p>}
      
      {result && (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Milestone /> Your Personalized Learning Roadmap</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{result.roadmap}</p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold tracking-tight">Skills to Focus On</h2>
                     <ul className="space-y-3">
                        {result.skillsToLearn.map((skill, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                                <span className="text-sm font-medium">{skill}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="space-y-4">
                     <h2 className="text-2xl font-bold tracking-tight">Potential Job Roles</h2>
                     <div className="flex flex-wrap gap-2">
                        {result.suggestedJobRoles.map((role, index) => (
                            <Badge key={index} variant="secondary" className="flex items-center gap-2 py-1 px-3">
                               <Briefcase className="h-4 w-4" />
                               <span>{role}</span>
                           </Badge>
                        ))}
                    </div>
                </div>
            </div>

            <Separator />

            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-4">Recommended Learning Resources</h2>
                {result.recommendedResources && result.recommendedResources.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {result.recommendedResources.map((resource, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                        <div className="flex items-start justify-between">
                            <BookOpenText className="w-8 h-8 text-primary mb-2" />
                            <Badge variant={resource.relevanceScore > 0.7 ? "default" : "secondary"} className="bg-accent text-accent-foreground">
                            Relevance: {(resource.relevanceScore * 100).toFixed(0)}%
                            </Badge>
                        </div>
                        <CardTitle className="text-lg">{resource.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground">{resource.description}</p>
                        </CardContent>
                        <CardFooter>
                        <Button asChild variant="outline" className="w-full">
                            <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                            View Resource
                            <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        </CardFooter>
                    </Card>
                    ))}
                </div>
                 ) : (
                    <Card>
                        <CardContent className="p-6">
                        <p className="text-center text-muted-foreground">No specific resources found. Focus on the general skills recommended.</p>
                        </CardContent>
                    </Card>
                 )}
            </div>
        </div>
      )}
      
      {result && (!result.recommendedResources || result.recommendedResources.length === 0) && !isPending && (
         <Card>
            <CardContent className="p-6">
              <p className="text-center text-muted-foreground">No results found. Try adjusting your answers or selecting a different exam.</p>
            </CardContent>
         </Card>
      )}

    </div>
  );
}
