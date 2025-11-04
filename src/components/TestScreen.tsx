import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle, ChevronLeft, ChevronRight, Grid3x3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { useApp } from '../contexts/AppContext';

export function TestScreen() {
  const { setCurrentScreen, questions, setTestResult } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questions[currentQuestion].id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    setTestResult({
      score,
      totalQuestions: questions.length,
      answers: selectedAnswers,
    });
    setCurrentScreen('results');
  };

  const jumpToQuestion = (index: number) => {
    setCurrentQuestion(index);
    setIsOverviewOpen(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isAnswered = selectedAnswers[questions[currentQuestion]?.id] !== undefined;
  const answeredCount = Object.keys(selectedAnswers).length;

  if (questions.length === 0) {
    setCurrentScreen('dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative">
      {/* Animated Background */}
      <motion.div
        className="absolute top-20 right-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="flex items-center gap-4 mb-4">
          <Button
            onClick={() => setCurrentScreen('dashboard')}
            variant="outline"
            size="icon"
            className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h2 className="text-gray-900 dark:text-white">
                Question {currentQuestion + 1} of {questions.length}
              </h2>
              <Sheet open={isOverviewOpen} onOpenChange={setIsOverviewOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                  >
                    <Grid3x3 className="w-4 h-4 mr-2" />
                    Overview
                  </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-[80vh]">
                  <SheetHeader>
                    <SheetTitle>Question Overview</SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="h-full mt-4">
                    <div className="grid grid-cols-5 gap-2 pb-20">
                      {questions.map((_, index) => (
                        <Button
                          key={index}
                          variant={currentQuestion === index ? "default" : "outline"}
                          className={`h-12 ${
                            selectedAnswers[questions[index].id] !== undefined
                              ? 'bg-green-500 hover:bg-green-600 text-white border-green-500'
                              : currentQuestion === index
                              ? 'bg-blue-500 hover:bg-blue-600'
                              : ''
                          }`}
                          onClick={() => jumpToQuestion(index)}
                        >
                          {index + 1}
                        </Button>
                      ))}
                    </div>
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            </div>
            <Progress value={progress} className="mt-2" />
            <div className="flex items-center justify-between mt-2">
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {answeredCount} of {questions.length} answered
              </p>
              <Badge variant="secondary" className="text-xs">
                {Math.round(progress)}%
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20 mb-4">
              <div className="flex items-start gap-3 mb-6">
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  Q{currentQuestion + 1}
                </Badge>
                <h3 className="text-gray-900 dark:text-white flex-1">
                  {questions[currentQuestion].question}
                </h3>
              </div>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      selectedAnswers[questions[currentQuestion].id] === index
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                        : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700'
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            selectedAnswers[questions[currentQuestion].id] === index
                              ? 'bg-white/20'
                              : 'bg-gray-100 dark:bg-gray-700'
                          }`}
                        >
                          <span
                            className={
                              selectedAnswers[questions[currentQuestion].id] === index
                                ? 'text-white'
                                : 'text-gray-600 dark:text-gray-400'
                            }
                          >
                            {String.fromCharCode(65 + index)}
                          </span>
                        </div>
                        <span>{option}</span>
                      </div>
                      {selectedAnswers[questions[currentQuestion].id] === index && (
                        <CheckCircle className="w-5 h-5" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex gap-3 mb-4">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="flex-1 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              {currentQuestion < questions.length - 1 ? (
                <Button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white disabled:opacity-50"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={answeredCount !== questions.length}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white disabled:opacity-50"
                >
                  Submit Test
                </Button>
              )}
            </div>

            {/* Submit Warning */}
            {currentQuestion === questions.length - 1 && answeredCount !== questions.length && (
              <Card className="p-4 bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900">
                <p className="text-orange-800 dark:text-orange-400 text-sm text-center">
                  Please answer all questions before submitting ({questions.length - answeredCount} remaining)
                </p>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
