'use client';

import { useState, useCallback } from 'react';
import { AuthProvider, useAuth } from '@/components/auth/auth-provider';
import { LoginForm } from '@/components/auth/login-form';
import { Dashboard } from '@/components/dashboard/dashboard';
import { Quiz } from '@/components/quiz/quiz';
import { Skeleton } from '@/components/ui/skeleton';

type Screen = 'loading' | 'login' | 'dashboard' | 'quiz';

function AppContent() {
  const { user, loading } = useAuth();
  const [screen, setScreen] = useState<Screen>('loading');
  const [quizCompleted, setQuizCompleted] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ibge_quiz_done') === 'true';
    }
    return false;
  });

  // Derive screen from auth state
  const currentScreen: Screen = loading ? 'loading' : !user ? 'login' : screen === 'login' || screen === 'loading' ? 'dashboard' : screen;

  const handleGoToQuiz = useCallback(() => {
    setScreen('quiz');
  }, []);

  const handleQuizComplete = useCallback(() => {
    setQuizCompleted(true);
    localStorage.setItem('ibge_quiz_done', 'true');
    setScreen('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('ibge_quiz_done');
    setScreen('login');
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setScreen('dashboard');
  }, []);

  // Clear quiz state on logout
  if (!user && quizCompleted) {
    localStorage.removeItem('ibge_quiz_done');
  }

  if (currentScreen === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-12 w-48 mx-auto" />
          <Skeleton className="h-4 w-64 mx-auto" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'login' || !user) {
    return <LoginForm />;
  }

  if (currentScreen === 'quiz') {
    return <Quiz onComplete={handleQuizComplete} onBack={handleBackToDashboard} />;
  }

  return <Dashboard onGoToQuiz={handleGoToQuiz} quizCompleted={quizCompleted} />;
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
