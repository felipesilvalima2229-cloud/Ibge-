import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();

    const result = await zai.functions.invoke('page_reader', {
      url: 'https://www.ibge.gov.br/estatisticas/multidominio/condicoes-de-vida-desigualdade-e-pobreza.html',
    });

    return NextResponse.json({
      success: true,
      title: result.data?.title || 'IBGE - Condições de Vida',
      url: result.data?.url,
      content: result.data?.html?.substring(0, 5000) || '',
      publishedTime: result.data?.publishedTime,
    });
  } catch (error) {
    console.error('IBGE fetch error:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar dados do IBGE', fallback: true },
      { status: 200 }
    );
  }
}
