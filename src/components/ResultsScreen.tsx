import { motion } from 'motion/react';
import { Trophy, ArrowLeft, RotateCcw, CheckCircle, XCircle, Download, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { useApp } from '../contexts/AppContext';

export function ResultsScreen() {
  const { setCurrentScreen, testResult, questions, setQuestions, setTestResult } = useApp();

  if (!testResult) {
    setCurrentScreen('dashboard');
    return null;
  }

  const percentage = Math.round((testResult.score / testResult.totalQuestions) * 100);

  const getGrade = () => {
    if (percentage >= 90) return { text: 'Excellent!', color: 'from-green-500 to-emerald-500', emoji: '🎉' };
    if (percentage >= 70) return { text: 'Good Job!', color: 'from-blue-500 to-cyan-500', emoji: '👏' };
    if (percentage >= 50) return { text: 'Not Bad!', color: 'from-yellow-500 to-orange-500', emoji: '👍' };
    return { text: 'Keep Learning!', color: 'from-red-500 to-pink-500', emoji: '💪' };
  };

  const grade = getGrade();

  const handleRetry = () => {
    setTestResult(null);
    setCurrentScreen('test');
  };

  const handleNewTest = () => {
    setQuestions([]);
    setTestResult(null);
    setCurrentScreen('dashboard');
  };

  const correctAnswers = questions.filter(q => testResult.answers[q.id] === q.correctAnswer);
  const incorrectAnswers = questions.filter(q => testResult.answers[q.id] !== q.correctAnswer);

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
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setCurrentScreen('dashboard')}
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-gray-900 dark:text-white">Test Results</h1>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="h-[calc(100vh-100px)]">
        <div className="relative z-10 px-4 pb-6">
          {/* Score Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Card className="p-8 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20 text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-6"
              >
                <div className={`inline-block bg-gradient-to-br ${grade.color} p-6 rounded-full`}>
                  <Trophy className="w-16 h-16 text-white" />
                </div>
              </motion.div>

              <div className="text-4xl mb-2">{grade.emoji}</div>
              <h2 className="text-gray-900 dark:text-white mb-2">{grade.text}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Your Score</p>

              <div className="mb-6">
                <div className={`text-6xl bg-gradient-to-r ${grade.color} bg-clip-text text-transparent mb-2`}>
                  {percentage}%
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {testResult.score} out of {testResult.totalQuestions} correct
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-xl">
                  <p className="text-green-600 dark:text-green-400 text-2xl">{correctAnswers.length}</p>
                  <p className="text-green-600 dark:text-green-400 text-xs">Correct</p>
                </div>
                <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-xl">
                  <p className="text-red-600 dark:text-red-400 text-2xl">{incorrectAnswers.length}</p>
                  <p className="text-red-600 dark:text-red-400 text-xs">Incorrect</p>
                </div>
                <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl">
                  <p className="text-blue-600 dark:text-blue-400 text-2xl">{testResult.totalQuestions}</p>
                  <p className="text-blue-600 dark:text-blue-400 text-xs">Total</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Performance Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <h3 className="text-gray-900 dark:text-white mb-3">Performance Insights</h3>
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl">
                    {Math.round((testResult.totalQuestions / 60) * 10) / 10}
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white text-sm">Est. Time</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs">~{testResult.totalQuestions * 1.5} min</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-xl">
                    {percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'F'}
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white text-sm">Grade</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs">Letter grade</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>

          {/* Detailed Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 dark:text-white">Review Answers</h3>
              <Badge variant="secondary">
                {questions.length} Questions
              </Badge>
            </div>
            <div className="space-y-3 mb-6">
              {questions.map((question, index) => {
                const userAnswer = testResult.answers[question.id];
                const isCorrect = userAnswer === question.correctAnswer;

                return (
                  <Card
                    key={question.id}
                    className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            Q{index + 1}
                          </Badge>
                          <Badge className={isCorrect ? 'bg-green-500' : 'bg-red-500'}>
                            {isCorrect ? 'Correct' : 'Incorrect'}
                          </Badge>
                        </div>
                        <p className="text-gray-900 dark:text-white text-sm mb-3">
                          {question.question.replace(/^\d+\.\s*/, '')}
                        </p>
                        <div className="space-y-2">
                          {question.options.map((option, optIndex) => {
                            const isUserAnswer = userAnswer === optIndex;
                            const isCorrectAnswer = question.correctAnswer === optIndex;
                            
                            return (
                              <div
                                key={optIndex}
                                className={`p-2 rounded-lg text-sm ${
                                  isCorrectAnswer
                                    ? 'bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900'
                                    : isUserAnswer && !isCorrect
                                    ? 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900'
                                    : 'bg-gray-50 dark:bg-gray-800/50'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-500 dark:text-gray-400">
                                    {String.fromCharCode(65 + optIndex)}.
                                  </span>
                                  <span className={
                                    isCorrectAnswer
                                      ? 'text-green-700 dark:text-green-300'
                                      : isUserAnswer && !isCorrect
                                      ? 'text-red-700 dark:text-red-300'
                                      : 'text-gray-700 dark:text-gray-300'
                                  }>
                                    {option}
                                  </span>
                                  {isCorrectAnswer && (
                                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 ml-auto" />
                                  )}
                                  {isUserAnswer && !isCorrect && (
                                    <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 ml-auto" />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <Button
              onClick={handleRetry}
              variant="outline"
              className="w-full"
              size="lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Retry Test
            </Button>
            <Button
              onClick={handleNewTest}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              size="lg"
            >
              New Test
            </Button>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}
