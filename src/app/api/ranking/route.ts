import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/ranking - Get leaderboard
export async function GET() {
  try {
    const scores = await db.quizScore.findMany({
      include: {
        user: {
          select: { id: true, name: true, email: true, avatarUrl: true },
        },
      },
      orderBy: [
        { percentage: 'desc' },
        { timeSeconds: 'asc' },
        { completedAt: 'asc' },
      ],
      take: 50,
    });

    const ranking = scores.map((entry, index) => ({
      position: index + 1,
      id: entry.id,
      userId: entry.user.id,
      name: entry.user.name || entry.user.email?.split('@')[0] || 'Anônimo',
      email: entry.user.email,
      avatarUrl: entry.user.avatarUrl,
      score: entry.score,
      totalQuestions: entry.totalQuestions,
      percentage: entry.percentage,
      timeSeconds: entry.timeSeconds,
      completedAt: entry.completedAt.toISOString(),
    }));

    return NextResponse.json({ success: true, ranking });
  } catch (error) {
    console.error('Ranking fetch error:', error);
    return NextResponse.json({ success: false, ranking: [], error: 'Erro ao buscar ranking' }, { status: 500 });
  }
}

// POST /api/ranking - Submit quiz score
export async function POST(request: NextRequest) {
  try {
    const { userId, name, email, score, totalQuestions, percentage, timeSeconds } = await request.json();

    if (score === undefined || totalQuestions === undefined || percentage === undefined) {
      return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });
    }

    // Upsert user
    const user = await db.user.upsert({
      where: { id: userId || `demo-${Date.now()}` },
      update: { name: name || undefined, email: email || undefined },
      create: {
        id: userId || `demo-${Date.now()}`,
        name: name || 'Usuário Demo',
        email: email || `demo-${Date.now()}@ibge.gov.br`,
      },
    });

    // Create score entry
    const quizScore = await db.quizScore.create({
      data: {
        userId: user.id,
        score,
        totalQuestions,
        percentage,
        timeSeconds: timeSeconds || null,
      },
    });

    return NextResponse.json({ success: true, id: quizScore.id });
  } catch (error) {
    console.error('Score submit error:', error);
    return NextResponse.json({ error: 'Erro ao salvar pontuação' }, { status: 500 });
  }
}
