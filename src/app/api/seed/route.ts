import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/seed - Seed demo ranking data
export async function POST() {
  try {
    const demoUsers = [
      { name: 'Ana Silva', email: 'ana@ibge.gov.br' },
      { name: 'Carlos Mendes', email: 'carlos@ibge.gov.br' },
      { name: 'Maria Oliveira', email: 'maria@ibge.gov.br' },
      { name: 'João Santos', email: 'joao@ibge.gov.br' },
      { name: 'Luciana Costa', email: 'luciana@ibge.gov.br' },
      { name: 'Pedro Almeida', email: 'pedro@ibge.gov.br' },
      { name: 'Fernanda Lima', email: 'fernanda@ibge.gov.br' },
      { name: 'Ricardo Souza', email: 'ricardo@ibge.gov.br' },
    ];

    const scores = [90, 80, 70, 60, 50, 40, 30, 20];
    const totalQ = 10;

    for (let i = 0; i < demoUsers.length; i++) {
      const user = await db.user.upsert({
        where: { email: demoUsers[i].email },
        update: { name: demoUsers[i].name },
        create: {
          id: `seed-user-${i + 1}`,
          name: demoUsers[i].name,
          email: demoUsers[i].email,
        },
      });

      await db.quizScore.create({
        data: {
          userId: user.id,
          score: Math.round(scores[i] * totalQ / 100),
          totalQuestions: totalQ,
          percentage: scores[i],
          timeSeconds: 60 + Math.floor(Math.random() * 180),
          completedAt: new Date(Date.now() - (i * 3600000)),
        },
      });
    }

    return NextResponse.json({ success: true, message: 'Demo data seeded' });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Erro ao criar dados demo' }, { status: 500 });
  }
}
