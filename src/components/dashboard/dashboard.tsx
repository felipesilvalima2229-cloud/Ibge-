'use client';

import React, { useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import {
  povertyData,
  giniData,
  regionalData,
  incomeDistribution,
  educationData,
  housingConditions,
  socialPrograms,
  keyIndicators,
  timelineEvents,
} from '@/lib/ibge-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  LogOut,
  TrendingDown,
  TrendingUp,
  Users,
  Home,
  GraduationCap,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Globe,
  Github,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  BookOpen,
  Brain,
  CheckCircle2,
  Trophy,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

const CHART_COLORS = ['#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899', '#f97316'];

interface DashboardProps {
  onGoToQuiz?: () => void;
  onGoToRanking?: () => void;
  quizCompleted?: boolean;
}

export function Dashboard({ onGoToQuiz, onGoToRanking, quizCompleted }: DashboardProps) {
  const { user, signOut, isDemo } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">Brasil em Dados</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                  Condições de Vida, Desigualdade e Pobreza — IBGE
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {isDemo && (
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-xs hidden sm:flex">
                  Demo
                </Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={onGoToRanking}
                className="gap-1.5 text-amber-700 border-amber-300 bg-amber-50 hover:bg-amber-100 dark:text-amber-400 dark:border-amber-700 dark:bg-amber-900/20"
              >
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Ranking</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onGoToQuiz}
                className={`gap-1.5 ${quizCompleted ? 'text-emerald-600 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-400 dark:border-emerald-700 dark:bg-emerald-900/20' : 'text-amber-600 border-amber-300 bg-amber-50 hover:bg-amber-100 dark:text-amber-400 dark:border-amber-700 dark:bg-amber-900/20'}`}
              >
                {quizCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Quiz Concluído</span>
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    <span className="hidden sm:inline">Fazer Quiz</span>
                  </>
                )}
              </Button>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="hidden sm:block text-gray-700 dark:text-gray-300 max-w-32 truncate">
                  {user?.name || user?.email}
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={signOut} className="text-gray-500 hover:text-red-600">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:w-auto lg:inline-grid lg:grid-cols-4">
            <TabsTrigger value="overview" className="gap-1">
              <Globe className="w-4 h-4 hidden sm:block" />
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="poverty" className="gap-1">
              <Users className="w-4 h-4 hidden sm:block" />
              Pobreza
            </TabsTrigger>
            <TabsTrigger value="inequality" className="gap-1">
              <AlertTriangle className="w-4 h-4 hidden sm:block" />
              Desigualdade
            </TabsTrigger>
            <TabsTrigger value="conditions" className="gap-1">
              <Home className="w-4 h-4 hidden sm:block" />
              Condições
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {keyIndicators.map((indicator, i) => (
                <Card key={i} className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {indicator.title}
                      </p>
                      {indicator.trend === 'down' ? (
                        indicator.title === 'Índice de Gini' ? (
                          <ArrowDownRight className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-emerald-500" />
                        )
                      ) : (
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      )}
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                      {indicator.value}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {indicator.description}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      <Badge
                        variant="secondary"
                        className={
                          indicator.trend === 'down' && indicator.title !== 'Rendimento Médio'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        }
                      >
                        {indicator.trendValue}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{indicator.source}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Poverty Evolution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Evolução da Pobreza</CardTitle>
                  <CardDescription>Taxa de pobreza e extrema pobreza (2012-2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={povertyData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="taxaPobreza"
                        name="Pobreza"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.15}
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="taxaExtremaPobreza"
                        name="Extrema Pobreza"
                        stroke="#ef4444"
                        fill="#ef4444"
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Gini Index */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Índice de Gini</CardTitle>
                  <CardDescription>Evolução da desigualdade de renda (2012-2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={giniData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0.48, 0.56]} tick={{ fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [value.toFixed(3)]}
                      />
                      <Line
                        type="monotone"
                        dataKey="gini"
                        name="Índice de Gini"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        dot={{ fill: '#f59e0b', r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Regional + Income Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Regional Poverty */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Pobreza por Região</CardTitle>
                  <CardDescription>Taxa de pobreza e extrema pobreza por região (2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={regionalData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis type="number" unit="%" tick={{ fontSize: 12 }} />
                      <YAxis dataKey="regiao" type="category" tick={{ fontSize: 12 }} width={100} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                      <Legend />
                      <Bar dataKey="taxaPobreza" name="Pobreza" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="taxaExtremaPobreza" name="Extrema Pobreza" fill="#ef4444" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Income Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Distribuição de Renda</CardTitle>
                  <CardDescription>Percentual de pessoas por faixa de rendimento (2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={incomeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="percentual"
                        nameKey="faixa"
                        label={({ faixa, percentual }) => `${faixa}: ${percentual}%`}
                        labelLine={false}
                      >
                        {incomeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.cor} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Linha do Tempo</CardTitle>
                <CardDescription>Marcos históricos na luta contra a pobreza e desigualdade</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-emerald-200 dark:bg-emerald-800" />
                  <div className="space-y-6">
                    {timelineEvents.map((event, i) => (
                      <div key={i} className="relative pl-10">
                        <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-950" />
                        <div className="flex items-baseline gap-3">
                          <Badge variant="outline" className="font-mono text-xs shrink-0">
                            {event.year}
                          </Badge>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{event.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Poverty Tab */}
          <TabsContent value="poverty" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Detailed Poverty Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Evolução da Taxa de Pobreza</CardTitle>
                  <CardDescription>Comparação entre pobreza e extrema pobreza no Brasil</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={povertyData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number, name: string) => {
                          if (name === 'populacaoPobre') return [`${value} milhões`, 'População em Pobreza'];
                          return [`${value}%`, name];
                        }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="taxaPobreza"
                        name="Taxa de Pobreza (%)"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="taxaExtremaPobreza"
                        name="Taxa de Extrema Pobreza (%)"
                        stroke="#ef4444"
                        fill="#ef4444"
                        fillOpacity={0.15}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Population in Poverty */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">População em Situação de Pobreza</CardTitle>
                  <CardDescription>Milhões de pessoas abaixo da linha de pobreza</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={povertyData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} unit=" M" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value} milhões`]}
                      />
                      <Bar
                        dataKey="populacaoPobre"
                        name="População em Pobreza (milhões)"
                        fill="#f59e0b"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Regional Deep Dive */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Análise Regional da Pobreza</CardTitle>
                <CardDescription>Comparação detalhada entre as regiões brasileiras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {regionalData.map((region, i) => (
                    <Card key={i} className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
                      <CardContent className="p-4 text-center">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">{region.regiao}</h3>
                        <div className="space-y-2">
                          <div>
                            <p className="text-2xl font-bold text-amber-600">{region.taxaPobreza}%</p>
                            <p className="text-xs text-gray-500">Pobreza</p>
                          </div>
                          <Separator />
                          <div>
                            <p className="text-xl font-bold text-red-600">{region.taxaExtremaPobreza}%</p>
                            <p className="text-xs text-gray-500">Extrema Pobreza</p>
                          </div>
                          <Separator />
                          <div>
                            <p className="text-lg font-bold text-emerald-600">R$ {region.rendimentoMedio}</p>
                            <p className="text-xs text-gray-500">Rendimento Médio</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inequality Tab */}
          <TabsContent value="inequality" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gini Evolution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Evolução do Índice de Gini</CardTitle>
                  <CardDescription>
                    Quanto mais próximo de 1, maior a desigualdade. O Brasil está entre os países mais desiguais do mundo.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={giniData}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0.48, 0.56]} tick={{ fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [value.toFixed(3)]}
                      />
                      <Line
                        type="monotone"
                        dataKey="gini"
                        name="Índice de Gini"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        dot={{ fill: '#f59e0b', r: 5 }}
                        activeDot={{ r: 7 }}
                      />
                      {/* Reference lines */}
                      <Line
                        type="monotone"
                        dataKey={() => 0.50}
                        name="Referência (0.500)"
                        stroke="#10b981"
                        strokeDasharray="5 5"
                        strokeWidth={1}
                        dot={false}
                        legendType="none"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <p className="text-xs text-amber-800 dark:text-amber-200">
                      <strong>Nota:</strong> O Índice de Gini varia de 0 (igualdade perfeita) a 1 (desigualdade máxima). 
                      Em 2023, o Brasil registrou 0,527, uma melhoria em relação ao pico de 0,539 em 2021, mas ainda entre os mais altos do mundo.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Income Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Distribuição de Renda por Faixa</CardTitle>
                  <CardDescription>Percentual da população por faixa de rendimento mensal</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={incomeDistribution}>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="faixa" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={60} />
                      <YAxis tick={{ fontSize: 12 }} unit="%" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                      <Bar dataKey="percentual" name="Percentual" radius={[4, 4, 0, 0]}>
                        {incomeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.cor} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Social Programs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Programas Sociais e Transferência de Renda</CardTitle>
                <CardDescription>Principais programas de combate à pobreza no Brasil</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Programa</th>
                        <th className="text-right py-3 px-4 font-semibold text-gray-900 dark:text-white">Beneficiários (milhões)</th>
                        <th className="text-right py-3 px-4 font-semibold text-gray-900 dark:text-white">Investimento (R$ bilhões)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {socialPrograms.map((program, i) => (
                        <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900">
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{program.programa}</td>
                          <td className="py-3 px-4 text-right font-medium text-emerald-600">{program.beneficiarios}</td>
                          <td className="py-3 px-4 text-right font-medium text-amber-600">R$ {program.investimento} bi</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Conditions Tab */}
          <TabsContent value="conditions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Education */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600" />
                    Escolaridade da População
                  </CardTitle>
                  <CardDescription>Nível de instrução da população adulta (2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={educationData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis type="number" unit="%" tick={{ fontSize: 12 }} />
                      <YAxis dataKey="categoria" type="category" tick={{ fontSize: 11 }} width={160} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                      <Bar dataKey="percentual" name="Percentual" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Housing Conditions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Home className="w-5 h-5 text-emerald-600" />
                    Condições de Moradia
                  </CardTitle>
                  <CardDescription>Adequação dos domicílios no Brasil (2023)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={housingConditions}
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                        innerRadius={50}
                        paddingAngle={4}
                        dataKey="percentual"
                        nameKey="tipo"
                        label={({ tipo, percentual }) => `${tipo}: ${percentual}%`}
                        labelLine={true}
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#f59e0b" />
                        <Cell fill="#ef4444" />
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(255,255,255,0.95)',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontSize: 12,
                        }}
                        formatter={(value: number) => [`${value}%`]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Regional Rendimento */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rendimento Médio por Região</CardTitle>
                <CardDescription>Rendimentoimento médio mensal por domicílio em 2023</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="regiao" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255,255,255,0.95)',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: 12,
                      }}
                      formatter={(value: number) => [`R$ ${value}`]}
                    />
                    <Bar dataKey="rendimentoMedio" name="Rendimento Médio (R$)" radius={[4, 4, 0, 0]}>
                      {regionalData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-900 dark:text-white">Brasil em Dados</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Painel interativo com dados sobre condições de vida, desigualdade e pobreza no Brasil.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                Fonte de Dados
              </h4>
              <a
                href="https://www.ibge.gov.br/estatisticas/multidominio/condicoes-de-vida-desigualdade-e-pobreza.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
              >
                IBGE — PNAD Contínua
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Autenticação
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Login seguro via Supabase Auth com proteção de dados e sessão gerenciada.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                Tecnologias
              </h4>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">Vercel</Badge>
                <Badge variant="outline" className="text-xs">Next.js</Badge>
                <Badge variant="outline" className="text-xs">Supabase</Badge>
                <Badge variant="outline" className="text-xs">Z.ai</Badge>
                <Badge variant="outline" className="text-xs">GitHub</Badge>
              </div>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
            <p>© 2024 Brasil em Dados — Dados públicos do IBGE</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Github className="w-3 h-3" />
                GitHub
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Powered by Z.ai
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
