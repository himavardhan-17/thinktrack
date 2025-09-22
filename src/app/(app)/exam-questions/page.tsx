'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { exams, examQuestions } from '@/lib/data';
import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';

export default function ExamQuestionsPage() {
  const [selectedExam, setSelectedExam] = useState(exams[0].value);
  const questions = examQuestions[selectedExam] || [];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});

  const handleExamChange = (value: string) => {
    setSelectedExam(value);
    setSelectedAnswers({});
    setShowAnswers({});
  };

  const handleAnswerChange = (questionIndex: number, selectedOption: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: selectedOption
    }));
  };

  const checkAnswer = (questionIndex: number) => {
    setShowAnswers(prev => ({
      ...prev,
      [questionIndex]: true
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Exam Questions</h1>
        <p className="text-muted-foreground">
          Here are some sample questions for the{' '}
          <span className="font-semibold text-foreground">
            {exams.find((e) => e.value === selectedExam)?.label || 'exam'}
          </span>
          .
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exam Selection</CardTitle>
          <CardDescription>
            Select an exam to see sample questions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full max-w-sm">
            <Label htmlFor="exam-select">Select Exam</Label>
            <Select value={selectedExam} onValueChange={handleExamChange}>
              <SelectTrigger id="exam-select">
                <SelectValue placeholder="Select an exam" />
              </SelectTrigger>
              <SelectContent>
                {exams.map((exam) => (
                  <SelectItem key={exam.value} value={exam.value}>
                    {exam.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        {questions.length > 0 ? (
            questions.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                    <CardTitle>Question {index + 1}</CardTitle>
                    <CardDescription>{item.question}</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={selectedAnswers[index]}
                    onValueChange={(value) => handleAnswerChange(index, value)}
                    className="space-y-2"
                  >
                    {item.options.map((option, optionIndex) => {
                      const isRevealed = showAnswers[index];
                      const isCorrect = item.answer === option;
                      const isSelected = selectedAnswers[index] === option;
                      
                      let optionClass = "";
                      if (isRevealed) {
                        if (isCorrect) {
                          optionClass = "text-green-600 font-bold";
                        } else if (isSelected && !isCorrect) {
                           optionClass = "text-red-600 line-through";
                        }
                      }

                      return (
                        <div key={optionIndex} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={`q${index}-o${optionIndex}`} />
                          <Label htmlFor={`q${index}-o${optionIndex}`} className={optionClass}>{option}</Label>
                        </div>
                      )
                    })}
                  </RadioGroup>
                  {showAnswers[index] && (
                     <p className="mt-4 text-sm font-semibold text-primary">Correct Answer: {item.answer}</p>
                  )}
                </CardContent>
                <CardFooter>
                   <Button onClick={() => checkAnswer(index)} disabled={!selectedAnswers[index] || showAnswers[index]}>Check Answer</Button>
                </CardFooter>
              </Card>
            ))
        ) : (
            <Card>
                <CardContent className="p-6">
                    <p className="text-muted-foreground">No questions available for this exam yet.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
