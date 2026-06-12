'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { quizQuestions, quizConfig, type QuizQuestion } from '@/lib/quiz-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  BarChart3,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  RotateCcw,
  BookOpen,
  ExternalLink,
  Sparkles,
  Target,
  Brain,
  ChevronRight,
} from 'lucide-react';

type Answer = {
  questionId: number;
  selected: number;
  correct: boolean;
};

type QuizState = 'intro' | 'playing' | 'feedback' | 'results';

interface QuizProps {
  onComplete?: (score: number, totalQuestions: number, percentage: number) => void;
  onBack?: () => void;
  userName?: string;
  userEmail?: string;
}

export function Quiz({ onComplete, onBack, userName, userEmail }: QuizProps) {
  const [state, setState] = useState<QuizState>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);
  const [startTime] = useState(Date.now());

  const startQuiz = useCallback(() => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, quizConfig.questionsPerRound);
    setShuffledQuestions(selected);
    setCurrentQ(0);
    setAnswers([]);
    setSelectedOption(null);
    setState('playing');
  }, []);

  const question = shuffledQuestions[currentQ];
  const totalQuestions = shuffledQuestions.length;

  const handleSelect = useCallback((index: number) => {
    if (state !== 'playing') return;
    setSelectedOption(index);
  }, [state]);

  const handleConfirm = useCallback(() => {
    if (selectedOption === null || !question) return;
    const isCorrect = selectedOption === question.correctIndex;
    setAnswers(prev => [...prev, { questionId: question.id, selected: selectedOption, correct: isCorrect }]);
    setState('feedback');
  }, [selectedOption, question]);

  const handleNext = useCallback(() => {
    if (currentQ + 1 >= totalQuestions) {
      setState('results');
      // Submit score to ranking API
      const finalCorrect = [...answers, selectedOption !== null && question ? { questionId: question.id, selected: selectedOption, correct: selectedOption === question.correctIndex } : null].filter(Boolean).length;
      const finalScore = totalQuestions > 0 ? Math.round((finalCorrect / totalQuestions) * 100) : 0;
      const timeSeconds = Math.round((Date.now() - startTime) / 1000);
      
      // Submit to API
      fetch('/api/ranking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: `user-${Date.now()}`,
          name: userName || 'Usuário',
          email: userEmail || '',
          score: finalCorrect,
          totalQuestions,
          percentage: finalScore,
          timeSeconds,
        }),
      }).catch(() => {});
    } else {
      setCurrentQ(prev => prev + 1);
      setSelectedOption(null);
      setState('playing');
    }
  }, [currentQ, totalQuestions, answers, selectedOption, question, startTime, userName, userEmail]);

  const correctCount = answers.filter(a => a.correct).length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = score >= quizConfig.passingScore;
  const progressPercent = totalQuestions > 0 ? ((currentQ + (state === 'results' ? 1 : 0)) / totalQuestions) * 100 : 0;

  const difficultyColor = (d: string) => {
    switch (d) {
      case 'facil': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'medio': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'dificil': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return '';
    }
  };

  const difficultyLabel = (d: string) => {
    switch (d) {
      case 'facil': return 'Fácil';
      case 'medio': return 'Médio';
      case 'dificil': return 'Difícil';
      default: return d;
    }
  };

  // --- INTRO SCREEN ---
  if (state === 'intro') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-orange-50 dark:from-emerald-950 dark:via-gray-950 dark:to-orange-950 p-4">
        <Card className="w-full max-w-lg shadow-xl border-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">{quizConfig.title}</CardTitle>
            <CardDescription className="text-base mt-2">{quizConfig.subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                <p className="text-2xl font-bold text-emerald-600">{quizConfig.questionsPerRound}</p>
                <p className="text-xs text-gray-500">Perguntas</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20">
                <p className="text-2xl font-bold text-amber-600">{quizConfig.passingScore}%</p>
                <p className="text-xs text-gray-500">Aprovação</p>
              </div>
              <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-900/20">
                <p className="text-2xl font-bold text-cyan-600">{quizQuestions.length}</p>
                <p className="text-xs text-gray-500">Banco</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Temas abordados:</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="gap-1"><Target className="w-3 h-3" /> Taxa de Pobreza</Badge>
                <Badge variant="outline" className="gap-1"><BarChart3 className="w-3 h-3" /> Índice de Gini</Badge>
                <Badge variant="outline" className="gap-1"><Sparkles className="w-3 h-3" /> Programas Sociais</Badge>
                <Badge variant="outline" className="gap-1"><BookOpen className="w-3 h-3" /> Educação</Badge>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-xs text-blue-700 dark:text-blue-300">
              <p className="font-semibold mb-1">📚 Fonte dos dados</p>
              <a
                href={quizConfig.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:no-underline flex items-center gap-1"
              >
                {quizConfig.sourceName}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button onClick={startQuiz} className="w-full bg-emerald-600 hover:bg-emerald-700 text-lg py-6 gap-2">
              <Brain className="w-5 h-5" />
              Iniciar Quiz
            </Button>
            {onBack && (
              <Button variant="outline" onClick={onBack} className="w-full gap-2">
                <BarChart3 className="w-4 h-4" />
                Voltar ao Dashboard
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    );
  }

  // --- RESULTS SCREEN ---
  if (state === 'results') {
    const getScoreBadge = () => {
      if (score >= 90) return { label: 'Excelente! 🏆', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <Trophy className="w-8 h-8" /> };
      if (score >= 70) return { label: 'Muito Bem! ⭐', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <Sparkles className="w-8 h-8" /> };
      if (score >= 50) return { label: 'Bom esforço! 📖', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400', icon: <BookOpen className="w-8 h-8" /> };
      return { label: 'Continue estudando! 📚', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <Target className="w-8 h-8" /> };
    };

    const badge = getScoreBadge();

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-orange-50 dark:from-emerald-950 dark:via-gray-950 dark:to-orange-950 p-4">
        <Card className="w-full max-w-2xl shadow-xl border-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 ${badge.color}`}>
              {badge.icon}
            </div>
            <CardTitle className="text-2xl">Resultado do Quiz</CardTitle>
            <CardDescription className="text-lg mt-1">{badge.label}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Score Circle */}
            <div className="flex flex-col items-center">
              <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${passed ? 'border-emerald-500' : 'border-amber-500'}`}>
                <div className="text-center">
                  <p className={`text-3xl font-bold ${passed ? 'text-emerald-600' : 'text-amber-600'}`}>{score}%</p>
                  <p className="text-xs text-gray-500">{correctCount}/{totalQuestions}</p>
                </div>
              </div>
              <Badge className={`mt-3 ${passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {passed ? '✅ Aprovado' : '📖 Tente novamente'}
              </Badge>
            </div>

            <Separator />

            {/* Review Answers */}
            <div>
              <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-3">Revisão das Respostas:</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scroll">
                {answers.map((answer, i) => {
                  const q = shuffledQuestions[i];
                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border ${
                        answer.correct
                          ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800'
                          : 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {answer.correct ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{q.question}</p>
                          {!answer.correct && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                              Sua resposta: {q.options[answer.selected]}
                            </p>
                          )}
                          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                            Resposta correta: {q.options[q.correctIndex]}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{q.explanation}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button onClick={startQuiz} className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2">
              <RotateCcw className="w-4 h-4" />
              Refazer Quiz
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                onComplete?.(correctCount, totalQuestions, score);
              }}
              className="w-full gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Voltar ao Dashboard
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // --- PLAYING / FEEDBACK SCREEN ---
  if (!question) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-orange-50 dark:from-emerald-950 dark:via-gray-950 dark:to-orange-950 p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Pergunta {currentQ + 1} de {totalQuestions}
            </span>
            <div className="flex items-center gap-2">
              <Badge className={difficultyColor(question.difficulty)}>
                {difficultyLabel(question.difficulty)}
              </Badge>
              <Badge variant="outline" className="text-xs">
                <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-500" />
                {correctCount} acertos
              </Badge>
            </div>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="shadow-xl border-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
            <CardDescription className="flex items-center gap-1 text-xs">
              <BookOpen className="w-3 h-3" />
              Fonte: {question.source}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isCorrect = index === question.correctIndex;
              const isFeedback = state === 'feedback';

              let optionStyle = 'border-gray-200 dark:border-gray-700 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10';
              if (isFeedback) {
                if (isCorrect) {
                  optionStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 ring-2 ring-emerald-500/30';
                } else if (isSelected && !isCorrect) {
                  optionStyle = 'border-red-500 bg-red-50 dark:bg-red-900/20 ring-2 ring-red-500/30';
                } else {
                  optionStyle = 'border-gray-200 dark:border-gray-700 opacity-50';
                }
              } else if (isSelected) {
                optionStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 ring-2 ring-emerald-500/30';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(index)}
                  disabled={isFeedback}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-3 ${optionStyle} ${
                    !isFeedback ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${
                    isSelected && !isFeedback
                      ? 'bg-emerald-600 text-white'
                      : isFeedback && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : isFeedback && isSelected && !isCorrect
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}>
                    {isFeedback && isCorrect ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : isFeedback && isSelected && !isCorrect ? (
                      <XCircle className="w-5 h-5" />
                    ) : (
                      String.fromCharCode(65 + index)
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{option}</span>
                </button>
              );
            })}

            {/* Feedback Explanation */}
            {state === 'feedback' && (
              <div className={`mt-4 p-4 rounded-xl ${
                selectedOption === question.correctIndex
                  ? 'bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800'
              }`}>
                <div className="flex items-start gap-2">
                  {selectedOption === question.correctIndex ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {selectedOption === question.correctIndex ? 'Correto!' : 'Incorreto!'}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{question.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-end gap-3">
            {state === 'playing' && (
              <Button
                onClick={handleConfirm}
                disabled={selectedOption === null}
                className="bg-emerald-600 hover:bg-emerald-700 gap-2"
              >
                Confirmar
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
            {state === 'feedback' && (
              <Button onClick={handleNext} className="bg-emerald-600 hover:bg-emerald-700 gap-2">
                {currentQ + 1 >= totalQuestions ? 'Ver Resultado' : 'Próxima'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </CardFooter>
        </Card>

        {/* Source link */}
        <div className="mt-4 text-center">
          <a
            href={quizConfig.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center justify-center gap-1"
          >
            <ExternalLink className="w-3 h-3" />
            {quizConfig.sourceName}
          </a>
        </div>
      </div>
    </div>
  );
}
