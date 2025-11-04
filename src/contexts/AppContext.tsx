import React, { createContext, useContext, useState } from 'react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface TestResult {
  score: number;
  totalQuestions: number;
  answers: Record<string, number>;
}

interface AppContextType {
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
  questions: Question[];
  setQuestions: (questions: Question[]) => void;
  testResult: TestResult | null;
  setTestResult: (result: TestResult | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        uploadedFile,
        setUploadedFile,
        questions,
        setQuestions,
        testResult,
        setTestResult,
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
