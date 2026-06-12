'use client';

import React, { useState } from 'react';
import { useAuth } from './auth-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mail, Lock, User, ShieldCheck, BarChart3, Github } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase';

export function LoginForm() {
  const { signIn, signUp, loading, error } = useAuth();
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!loginEmail || !loginPassword) {
      setLocalError('Preencha todos os campos');
      return;
    }
    try {
      await signIn(loginEmail, loginPassword);
    } catch {
      setLocalError('Email ou senha inválidos');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!registerEmail || !registerPassword || !registerName) {
      setLocalError('Preencha todos os campos');
      return;
    }
    if (registerPassword.length < 6) {
      setLocalError('A senha deve ter pelo menos 6 caracteres');
      return;
    }
    try {
      await signUp(registerEmail, registerPassword, registerName);
    } catch {
      setLocalError('Erro ao criar conta');
    }
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-orange-50 dark:from-emerald-950 dark:via-gray-950 dark:to-orange-950 p-4">
      {/* Hero Banner Image */}
      <div className="w-full max-w-4xl mb-6 rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="/hero-image.png"
          alt="Brasil em Dados — Visualização de dados sobre pobreza e desigualdade"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Hero Section */}
      <div className="w-full max-w-4xl mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Brasil em Dados
          </h1>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Condições de Vida, Desigualdade e Pobreza no Brasil — Dados do IBGE
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Imagem gerada por Z.ai AI
        </p>
        <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
          <Badge variant="secondary" className="gap-1">
            <ShieldCheck className="w-3 h-3" />
            Supabase Auth
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <BarChart3 className="w-3 h-3" />
            Dados IBGE
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Github className="w-3 h-3" />
            GitHub
          </Badge>
        </div>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-xl">Acesso ao Painel</CardTitle>
          <CardDescription>
            Faça login para acessar os dados e visualizações
          </CardDescription>
          {!isSupabaseConfigured && (
            <div className="mt-2">
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800">
                Modo Demo — Configure Supabase para autenticação real
              </Badge>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Entrar</TabsTrigger>
              <TabsTrigger value="register">Criar Conta</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="mt-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="seu@email.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Entrando...
                    </>
                  ) : (
                    'Entrar'
                  )}
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="register" className="mt-4">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-name">Nome</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Seu nome"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="seu@email.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Mínimo 6 caracteres"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Criando conta...
                    </>
                  ) : (
                    'Criar Conta'
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          {displayError && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{displayError}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-2 text-xs text-gray-500 dark:text-gray-400">
          <p>Dados: IBGE — PNAD Contínua</p>
          <p>Auth: Supabase • Deploy: Vercel • AI: Z.ai</p>
        </CardFooter>
      </Card>

      {/* Tech Stack */}
      <div className="mt-8 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 19.5h20L12 2zm0 4l7 13.5H5L12 6z"/></svg>
          Vercel
        </div>
        <div className="flex items-center gap-1">
          <ShieldCheck className="w-4 h-4" />
          Supabase
        </div>
        <div className="flex items-center gap-1">
          <BarChart3 className="w-4 h-4" />
          IBGE
        </div>
        <div className="flex items-center gap-1">
          <Github className="w-4 h-4" />
          GitHub
        </div>
      </div>
    </div>
  );
}
