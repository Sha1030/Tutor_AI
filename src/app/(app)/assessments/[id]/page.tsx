'use client';

import { useState, use } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';


const quizData = [
  {
    question: "What is the derivative of x^2?",
    options: ["2x", "x", "x^3", "2"],
    answer: "2x",
  },
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Solve for x: 2x + 3 = 11",
    options: ["3", "4", "5", "8"],
    answer: "4",
  },
];

export default function AssessmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: string}>({});
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
  const currentQuestion = quizData[currentQuestionIndex];

  const handleNext = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };
  
  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers(prev => ({...prev, [currentQuestionIndex]: value}));
  }
  
  const calculateScore = () => {
    let score = 0;
    quizData.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) {
        score++;
      }
    });
    return (score / quizData.length) * 100;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Assessment: Algebra Quiz ${id}`}
        description="Test your knowledge and skills."
      />
      <Card>
        <CardHeader>
          <CardTitle>Question {currentQuestionIndex + 1} of {quizData.length}</CardTitle>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg font-semibold">{currentQuestion.question}</p>
          <RadioGroup 
            value={selectedAnswers[currentQuestionIndex]} 
            onValueChange={handleAnswerSelect}
            className="space-y-2"
          >
            {currentQuestion.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2 rounded-md border p-3 hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/10">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          {currentQuestionIndex < quizData.length - 1 ? (
            <Button onClick={handleNext}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={() => setShowResults(true)} disabled={!selectedAnswers[currentQuestionIndex]}>
              Submit Assessment
            </Button>
          )}
        </CardFooter>
      </Card>

      <AlertDialog open={showResults} onOpenChange={setShowResults}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Assessment Complete!</AlertDialogTitle>
            <AlertDialogDescription>
              You've finished the quiz. Here is your score.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 text-center">
            <p className="text-muted-foreground">Your Score</p>
            <p className="font-headline text-6xl font-bold text-primary">{calculateScore().toFixed(0)}%</p>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => (window.location.href = '/dashboard')}>
              Back to Dashboard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
