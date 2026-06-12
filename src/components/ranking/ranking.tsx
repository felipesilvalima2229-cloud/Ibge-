'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Trophy,
  Medal,
  Award,
  BarChart3,
  RefreshCw,
  ArrowLeft,
  Crown,
  Star,
  Zap,
} from 'lucide-react';

type RankingEntry = {
  position: number;
  id: string;
  userId: string;
  name: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSeconds: number | null;
  completedAt: string;
};

interface RankingProps {
  onBack?: () => void;
  currentUserEmail?: string;
}

export function Ranking({ onBack, currentUserEmail }: RankingProps) {
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRanking = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ranking');
      const data = await res.json();
      if (data.success) {
        setRanking(data.ranking);
      } else {
        setError('Erro ao carregar ranking');
      }
    } catch {
      setError('Erro de conexão');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRanking();
  }, [fetchRanking]);

  const top3 = ranking.slice(0, 3);
  const rest = ranking.slice(3);

  const getMedalColor = (pos: number) => {
    switch (pos) {
      case 1: return 'from-yellow-400 to-yellow-600';
      case 2: return 'from-gray-300 to-gray-500';
      case 3: return 'from-orange-400 to-orange-600';
      default: return '';
    }
  };

  const getMedalImage = (pos: number) => {
    switch (pos) {
      case 1: return '/rank-gold.png';
      case 2: return '/rank-silver.png';
      case 3: return '/rank-bronze.png';
      default: return '';
    }
  };

  const getMedalBadge = (pos: number) => {
    switch (pos) {
      case 1: return { text: '1º Lugar', class: 'bg-yellow-100 text-yellow-800 border-yellow-300', icon: <Crown className="w-3 h-3" /> };
      case 2: return { text: '2º Lugar', class: 'bg-gray-100 text-gray-700 border-gray-300', icon: <Medal className="w-3 h-3" /> };
      case 3: return { text: '3º Lugar', class: 'bg-orange-100 text-orange-700 border-orange-300', icon: <Award className="w-3 h-3" /> };
      default: return { text: '', class: '', icon: null };
    }
  };

  // Podium order: 2nd, 1st, 3rd
  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-emerald-50 via-white to-amber-50 dark:from-gray-950 dark:via-gray-950 dark:to-amber-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              {onBack && (
                <Button variant="ghost" size="sm" onClick={onBack} className="text-gray-500">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              )}
              <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">Ranking</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                  Quiz IBGE — Condições de Vida no Brasil
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={fetchRanking} disabled={loading} className="gap-1.5">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Atualizar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="space-y-6">
            <div className="flex items-end justify-center gap-4 pt-8">
              <Skeleton className="w-32 h-48 rounded-xl" />
              <Skeleton className="w-32 h-64 rounded-xl" />
              <Skeleton className="w-32 h-40 rounded-xl" />
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map(i => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          </div>
        ) : error ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-red-500 mb-4">{error}</p>
              <Button onClick={fetchRanking} variant="outline">Tentar novamente</Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Podium - Top 3 */}
            {top3.length > 0 && (
              <div className="mb-10">
                <h2 className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">
                  🏆 Pódio dos Melhores
                </h2>
                <div className="flex items-end justify-center gap-3 sm:gap-6">
                  {podiumOrder.map((entry) => {
                    const pos = entry.position;
                    const isCenter = pos === 1;
                    const badge = getMedalBadge(pos);

                    return (
                      <div
                        key={entry.id}
                        className={`flex flex-col items-center ${
                          isCenter ? 'order-2' : pos === 2 ? 'order-1' : 'order-3'
                        }`}
                      >
                        {/* Trophy Image */}
                        <div className={`relative mb-3 ${isCenter ? 'w-24 h-28 sm:w-32 sm:h-36' : 'w-20 h-24 sm:w-24 sm:h-28'}`}>
                          <img
                            src={getMedalImage(pos)}
                            alt={`${pos}º lugar`}
                            className="w-full h-full object-contain drop-shadow-lg"
                          />
                          <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br ${getMedalColor(pos)} flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white dark:border-gray-800`}>
                            {pos}
                          </div>
                        </div>

                        {/* Card */}
                        <Card className={`w-28 sm:w-40 text-center shadow-lg border-0 ${
                          isCenter
                            ? 'bg-gradient-to-b from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 ring-2 ring-yellow-300 dark:ring-yellow-700'
                            : pos === 2
                              ? 'bg-gradient-to-b from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-gray-900/50 ring-1 ring-gray-200 dark:ring-gray-700'
                              : 'bg-gradient-to-b from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 ring-1 ring-orange-200 dark:ring-orange-800'
                        } ${isCenter ? 'pt-2 pb-4' : 'pt-1 pb-3'}`}>
                          <CardContent className="p-3">
                            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full mx-auto mb-2 bg-gradient-to-br ${getMedalColor(pos)} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                              {entry.name.charAt(0).toUpperCase()}
                            </div>
                            <p className="font-bold text-gray-900 dark:text-white text-sm truncate">
                              {entry.name}
                            </p>
                            <Badge variant="outline" className={`mt-1 text-xs ${badge.class}`}>
                              {badge.icon}
                              <span className="ml-1">{badge.text}</span>
                            </Badge>
                            <div className="mt-2">
                              <p className={`text-2xl font-bold ${isCenter ? 'text-yellow-600' : pos === 2 ? 'text-gray-600' : 'text-orange-600'}`}>
                                {entry.percentage}%
                              </p>
                              <p className="text-xs text-gray-500">
                                {entry.score}/{entry.totalQuestions}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Full Ranking Table */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-emerald-600" />
                      Classificação Completa
                    </CardTitle>
                    <CardDescription>
                      {ranking.length} participante{ranking.length !== 1 ? 's' : ''} no ranking
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Zap className="w-3 h-3" />
                    Atualizado
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {ranking.length === 0 ? (
                  <div className="text-center py-12">
                    <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">Nenhum participante ainda.</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500">Seja o primeiro a completar o quiz!</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                    {ranking.map((entry) => {
                      const isCurrentUser = currentUserEmail && entry.name === currentUserEmail?.split('@')[0];
                      const isTop3 = entry.position <= 3;

                      return (
                        <div
                          key={entry.id}
                          className={`flex items-center gap-3 sm:gap-4 p-3 rounded-xl transition-colors ${
                            isCurrentUser
                              ? 'bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-300 dark:ring-emerald-700'
                              : isTop3
                                ? 'bg-amber-50/50 dark:bg-amber-900/10'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                          }`}
                        >
                          {/* Position */}
                          <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm ${
                            entry.position === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                            entry.position === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white' :
                            entry.position === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                            'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                          }`}>
                            {entry.position <= 3 ? (
                              entry.position === 1 ? <Crown className="w-4 h-4 sm:w-5 sm:h-5" /> :
                              entry.position === 2 ? <Medal className="w-4 h-4 sm:w-5 sm:h-5" /> :
                              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                            ) : (
                              entry.position
                            )}
                          </div>

                          {/* Avatar + Name */}
                          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              isTop3
                                ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white'
                                : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                            }`}>
                              {entry.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                {entry.name}
                                {isCurrentUser && (
                                  <span className="text-xs text-emerald-600 dark:text-emerald-400 ml-1">(você)</span>
                                )}
                              </p>
                              <p className="text-xs text-gray-400 dark:text-gray-500">
                                {new Date(entry.completedAt).toLocaleDateString('pt-BR')}
                              </p>
                            </div>
                          </div>

                          {/* Score */}
                          <div className="text-right shrink-0">
                            <p className={`text-lg font-bold ${
                              entry.percentage >= 80 ? 'text-emerald-600' :
                              entry.percentage >= 60 ? 'text-amber-600' :
                              'text-red-500'
                            }`}>
                              {entry.percentage}%
                            </p>
                            <p className="text-xs text-gray-400">
                              {entry.score}/{entry.totalQuestions}
                            </p>
                          </div>

                          {/* Stars based on score */}
                          <div className="hidden sm:flex items-center gap-0.5 shrink-0">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.round(entry.percentage / 20)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-200 dark:text-gray-700'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats Cards */}
            {ranking.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-600">{ranking.length}</p>
                    <p className="text-xs text-gray-500">Participantes</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-amber-600">
                      {ranking.length > 0 ? Math.round(ranking.reduce((acc, e) => acc + e.percentage, 0) / ranking.length) : 0}%
                    </p>
                    <p className="text-xs text-gray-500">Média Geral</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-yellow-600">{ranking.filter(e => e.percentage >= 60).length}</p>
                    <p className="text-xs text-gray-500">Aprovados</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-orange-600">{ranking.filter(e => e.percentage >= 80).length}</p>
                    <p className="text-xs text-gray-500">Excelentes</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-gray-400">
          Ranking do Quiz IBGE — Condições de Vida, Desigualdade e Pobreza no Brasil
        </div>
      </footer>
    </div>
  );
}
