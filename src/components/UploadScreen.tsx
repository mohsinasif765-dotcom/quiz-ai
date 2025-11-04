import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, FileText, Video, Music, ArrowLeft, Loader2, CheckCircle, Plus, Minus } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Label } from './ui/label';
import { useApp } from '../contexts/AppContext';
import { useTheme } from '../contexts/ThemeContext';
import { BottomNav } from './BottomNav';

export function UploadScreen() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [questionCount, setQuestionCount] = useState(10);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setCurrentScreen, setUploadedFile, setQuestions } = useApp();
  const { theme } = useTheme();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const generateMockQuestions = (count: number) => {
    const questionTemplates = [
      {
        question: 'What is the primary focus of this content?',
        options: ['Fundamental concepts', 'Advanced applications', 'Historical context', 'Future implications'],
      },
      {
        question: 'Which methodology is emphasized in the material?',
        options: ['Theoretical approach', 'Practical implementation', 'Comparative analysis', 'Experimental research'],
      },
      {
        question: 'What key principle is discussed?',
        options: ['Systematic organization', 'Creative innovation', 'Efficient optimization', 'Strategic planning'],
      },
      {
        question: 'How does the content suggest solving complex problems?',
        options: ['Break into smaller parts', 'Use established patterns', 'Apply creative thinking', 'Leverage technology'],
      },
      {
        question: 'What is the recommended approach for learning this material?',
        options: ['Active practice', 'Passive reading', 'Group discussion', 'Individual reflection'],
      },
      {
        question: 'Which concept forms the foundation of the topic?',
        options: ['Core principles', 'Supporting theories', 'Practical examples', 'Case studies'],
      },
      {
        question: 'What type of thinking is required to master this subject?',
        options: ['Analytical reasoning', 'Creative problem-solving', 'Critical evaluation', 'Strategic planning'],
      },
      {
        question: 'How should one approach advanced topics in this field?',
        options: ['Build on fundamentals', 'Learn independently', 'Seek expert guidance', 'Practice extensively'],
      },
      {
        question: 'What is the most important skill developed through this content?',
        options: ['Problem-solving ability', 'Technical knowledge', 'Communication skills', 'Leadership qualities'],
      },
      {
        question: 'Which aspect of the topic requires the most attention?',
        options: ['Understanding concepts', 'Practical application', 'Theoretical foundation', 'Real-world examples'],
      },
      {
        question: 'What role does practice play in mastering this subject?',
        options: ['Essential for retention', 'Helpful but optional', 'Only for beginners', 'Not necessary'],
      },
      {
        question: 'How does this topic relate to broader concepts?',
        options: ['Interdisciplinary connections', 'Standalone knowledge', 'Prerequisite for advanced study', 'Foundation for specialization'],
      },
      {
        question: 'What is the best strategy for retaining information from this content?',
        options: ['Regular review and practice', 'One-time intensive study', 'Passive consumption', 'Memorization only'],
      },
      {
        question: 'Which learning outcome is prioritized in the material?',
        options: ['Deep understanding', 'Quick completion', 'Surface knowledge', 'Memorization'],
      },
      {
        question: 'How does the content recommend applying knowledge?',
        options: ['Real-world scenarios', 'Theoretical exercises', 'Simulated environments', 'Abstract concepts'],
      },
      {
        question: 'What prerequisite knowledge is assumed in this material?',
        options: ['Basic fundamentals', 'Advanced expertise', 'No prior knowledge', 'Specific domain skills'],
      },
      {
        question: 'Which technique is most effective for this topic?',
        options: ['Active learning', 'Passive observation', 'Rote memorization', 'Speed reading'],
      },
      {
        question: 'How should one evaluate their understanding of this content?',
        options: ['Self-testing and application', 'Reviewing notes only', 'Discussing with peers', 'Reading repeatedly'],
      },
      {
        question: 'What common mistake should be avoided when learning this material?',
        options: ['Skipping fundamentals', 'Practicing too much', 'Asking questions', 'Taking breaks'],
      },
      {
        question: 'Which resource complements this content best?',
        options: ['Practical exercises', 'Additional reading', 'Video tutorials', 'Study groups'],
      },
    ];

    const questions = [];
    for (let i = 0; i < count; i++) {
      const template = questionTemplates[i % questionTemplates.length];
      const correctAnswer = Math.floor(Math.random() * 4);
      
      questions.push({
        id: `${i + 1}`,
        question: `${i + 1}. ${template.question}`,
        options: template.options,
        correctAnswer,
      });
    }

    return questions;
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      setUploading(false);
      setProcessing(true);

      // Mock AI processing - generate questions based on count
      setTimeout(() => {
        const mockQuestions = generateMockQuestions(questionCount);

        setUploadedFile(file);
        setQuestions(mockQuestions);
        setProcessing(false);
        setCurrentScreen('test');
      }, 2500);
    }, 2000);
  };

  const getFileIcon = () => {
    if (!file) return Upload;
    const type = file.type;
    if (type.includes('pdf')) return FileText;
    if (type.includes('video')) return Video;
    if (type.includes('audio')) return Music;
    return FileText;
  };

  const FileIcon = getFileIcon();

  const handleQuestionCountChange = (delta: number) => {
    const newCount = questionCount + delta;
    if (newCount >= 5 && newCount <= 100) {
      setQuestionCount(newCount);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative pb-24">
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
        <div className="flex items-center gap-4 mb-6">
          <Button
            onClick={() => setCurrentScreen('dashboard')}
            variant="outline"
            size="icon"
            className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-gray-900 dark:text-white">Upload Content</h1>
            <p className="text-gray-600 dark:text-gray-400">Select your learning material</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 pb-6 flex flex-col items-center justify-center min-h-[calc(100vh-120px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="p-8 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            {!uploading && !processing ? (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,audio/*,video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {!file ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-12 text-center cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                  >
                    <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-gray-900 dark:text-white mb-2">Upload File</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Click to browse or drag and drop
                    </p>
                    <p className="text-gray-500 dark:text-gray-500 text-sm">
                      PDF, Audio or Video files
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-950/50 rounded-xl">
                      <div className="bg-blue-500 p-3 rounded-lg">
                        <FileIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 dark:text-white truncate">{file.name}</p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    {/* Question Count Selector */}
                    <div className="space-y-3">
                      <Label className="text-gray-900 dark:text-white">
                        Number of Questions
                      </Label>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuestionCountChange(-5)}
                          disabled={questionCount <= 5}
                          className="rounded-full"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <div className="flex-1 text-center">
                          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl p-4">
                            <p className="text-3xl">{questionCount}</p>
                            <p className="text-sm opacity-90">MCQs</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuestionCountChange(5)}
                          disabled={questionCount >= 100}
                          className="rounded-full"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs text-center">
                        Choose between 5-100 questions
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => setFile(null)}
                        variant="outline"
                        className="flex-1"
                      >
                        Change
                      </Button>
                      <Button
                        onClick={handleUpload}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                      >
                        Generate Quiz
                      </Button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center space-y-6">
                {uploading ? (
                  <>
                    <div className="bg-blue-500 p-6 rounded-full inline-block">
                      <Upload className="w-12 h-12 text-white animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white mb-2">Uploading...</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Please wait while we upload your file
                      </p>
                      <Progress value={progress} className="w-full" />
                      <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">{progress}%</p>
                    </div>
                  </>
                ) : (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-full inline-block">
                        <Loader2 className="w-12 h-12 text-white animate-spin" />
                      </div>
                    </motion.div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white mb-2">Processing with AI...</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Our AI is analyzing your content and generating {questionCount} quiz questions
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
