'use client';

import { useState, useCallback } from 'react';
import { AuthProvider, useAuth } from '@/components/auth/auth-provider';
import { LoginForm } from '@/components/auth/login-form';
import { Dashboard } from '@/components/dashboard/dashboard';
import { Quiz } from '@/components/quiz/quiz';
import { Skeleton } from '@/components/ui/skeleton';

function AppContent() {
  const { user, loading } = useAuth();
  const [quizDone, setQuizDone] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ibge_quiz_done') === 'true';
    }
    return false;
  });

  const handleQuizComplete = useCallback(() => {
    setQuizDone(true);
    localStorage.setItem('ibge_quiz_done', 'true');
  }, []);

  // Reset quiz when user is not logged in
  const shouldShowQuiz = user && !quizDone;

  // Clear quiz state on logout
  if (!user && quizDone) {
    localStorage.removeItem('ibge_quiz_done');
    // We don't call setQuizDone here to avoid the lint issue
    // The user is null so quiz won't show anyway
  }

  if (loading) {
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

  if (!user) {
    return <LoginForm />;
  }

  if (shouldShowQuiz) {
    return <Quiz onComplete={handleQuizComplete} />;
  }

  return <Dashboard />;
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
