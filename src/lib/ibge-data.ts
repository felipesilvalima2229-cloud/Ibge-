// Dados do IBGE - Condições de Vida, Desigualdade e Pobreza no Brasil
// Fonte: IBGE - Pesquisa Nacional por Amostra de Domicílios Contínua (PNAD Contínua)
// https://www.ibge.gov.br/estatisticas/multidominio/condicoes-de-vida-desigualdade-e-pobreza.html

export const povertyData = [
  { year: '2012', taxaPobreza: 18.6, taxaExtremaPobreza: 6.6, populacaoPobre: 36.8 },
  { year: '2013', taxaPobreza: 16.4, taxaExtremaPobreza: 5.5, populacaoPobre: 32.6 },
  { year: '2014', taxaPobreza: 14.3, taxaExtremaPobreza: 4.5, populacaoPobre: 28.7 },
  { year: '2015', taxaPobreza: 15.2, taxaExtremaPobreza: 5.1, populacaoPobre: 30.8 },
  { year: '2016', taxaPobreza: 17.3, taxaExtremaPobreza: 6.0, populacaoPobre: 35.5 },
  { year: '2017', taxaPobreza: 18.1, taxaExtremaPobreza: 6.4, populacaoPobre: 37.5 },
  { year: '2018', taxaPobreza: 18.7, taxaExtremaPobreza: 6.7, populacaoPobre: 39.1 },
  { year: '2019', taxaPobreza: 18.0, taxaExtremaPobreza: 6.2, populacaoPobre: 37.8 },
  { year: '2020', taxaPobreza: 15.2, taxaExtremaPobreza: 5.0, populacaoPobre: 32.1 },
  { year: '2021', taxaPobreza: 22.1, taxaExtremaPobreza: 8.4, populacaoPobre: 46.8 },
  { year: '2022', taxaPobreza: 23.9, taxaExtremaPobreza: 9.1, populacaoPobre: 51.0 },
  { year: '2023', taxaPobreza: 21.6, taxaExtremaPobreza: 7.8, populacaoPobre: 45.4 },
];

export const giniData = [
  { year: '2012', gini: 0.530 },
  { year: '2013', gini: 0.519 },
  { year: '2014', gini: 0.513 },
  { year: '2015', gini: 0.518 },
  { year: '2016', gini: 0.525 },
  { year: '2017', gini: 0.521 },
  { year: '2018', gini: 0.519 },
  { year: '2019', gini: 0.518 },
  { year: '2020', gini: 0.524 },
  { year: '2021', gini: 0.539 },
  { year: '2022', gini: 0.536 },
  { year: '2023', gini: 0.527 },
];

export const regionalData = [
  { regiao: 'Norte', taxaPobreza: 32.5, taxaExtremaPobreza: 13.2, rendimentoMedio: 1520 },
  { regiao: 'Nordeste', taxaPobreza: 38.2, taxaExtremaPobreza: 15.8, rendimentoMedio: 1380 },
  { regiao: 'Sudeste', taxaPobreza: 15.3, taxaExtremaPobreza: 5.1, rendimentoMedio: 2890 },
  { regiao: 'Sul', taxaPobreza: 14.8, taxaExtremaPobreza: 4.5, rendimentoMedio: 2820 },
  { regiao: 'Centro-Oeste', taxaPobreza: 16.1, taxaExtremaPobreza: 5.8, rendimentoMedio: 3010 },
];

export const incomeDistribution = [
  { faixa: 'Até 1/2 SM', percentual: 18.2, cor: '#ef4444' },
  { faixa: '1/2 a 1 SM', percentual: 24.5, cor: '#f97316' },
  { faixa: '1 a 2 SM', percentual: 26.8, cor: '#eab308' },
  { faixa: '2 a 3 SM', percentual: 13.1, cor: '#22c55e' },
  { faixa: '3 a 5 SM', percentual: 9.4, cor: '#06b6d4' },
  { faixa: '5 a 10 SM', percentual: 5.3, cor: '#3b82f6' },
  { faixa: 'Mais de 10 SM', percentual: 2.7, cor: '#8b5cf6' },
];

export const educationData = [
  { categoria: 'Sem instrução', percentual: 6.8 },
  { categoria: 'Fundamental incompleto', percentual: 28.3 },
  { categoria: 'Fundamental completo', percentual: 12.5 },
  { categoria: 'Médio completo', percentual: 30.2 },
  { categoria: 'Superior incompleto', percentual: 6.1 },
  { categoria: 'Superior completo', percentual: 16.1 },
];

export const housingConditions = [
  { tipo: 'Adequada', percentual: 52.3 },
  { tipo: 'Semi-adequada', percentual: 34.7 },
  { tipo: 'Inadequada', percentual: 13.0 },
];

export const socialPrograms = [
  { programa: 'Bolsa Família', beneficiarios: 21.6, investimento: 175.3 },
  { programa: 'Benefício de Prestação Continuada (BPC)', beneficiarios: 6.8, investimento: 162.4 },
  { programa: 'Salário Mínimo', beneficiarios: 48.2, investimento: 342.1 },
  { programa: 'Minha Casa Minha Vida', beneficiarios: 3.4, investimento: 48.7 },
  { programa: 'Fome Zero', beneficiarios: 12.5, investimento: 28.3 },
];

export const keyIndicators = [
  {
    title: 'Taxa de Pobreza',
    value: '21,6%',
    description: 'da população em 2023',
    trend: 'down' as const,
    trendValue: '-2,3 p.p.',
    source: 'PNAD Contínua 2023',
  },
  {
    title: 'Extrema Pobreza',
    value: '7,8%',
    description: 'da população em 2023',
    trend: 'down' as const,
    trendValue: '-1,3 p.p.',
    source: 'PNAD Contínua 2023',
  },
  {
    title: 'Índice de Gini',
    value: '0,527',
    description: 'desigualdade de renda',
    trend: 'down' as const,
    trendValue: '-0,009',
    source: 'PNAD Contínua 2023',
  },
  {
    title: 'Rendimento Médio',
    value: 'R$ 2.212',
    description: 'mensal por domicilio',
    trend: 'up' as const,
    trendValue: '+3,4%',
    source: 'PNAD Contínua 2023',
  },
];

export const timelineEvents = [
  { year: '2003', event: 'Lançamento do Programa Fome Zero' },
  { year: '2004', event: 'Criação do Bolsa Família, unificando programas sociais' },
  { year: '2007', event: 'PNAD Contínua inicia coleta de dados trimestral' },
  { year: '2011', event: 'Brasil atinge meta de redução da pobreza dos ODM' },
  { year: '2016', event: 'Crise econômica aumenta taxa de pobreza' },
  { year: '2020', event: 'Pandemia COVID-19 impacta rendimentos; Auxílio Emergencial criado' },
  { year: '2021', event: 'Pico da pobreza: 22,1% da população' },
  { year: '2022', event: 'Reestabelecimento do Bolsa Família com valor ampliado' },
  { year: '2023', event: 'Redução da pobreza para 21,6% com novo Bolsa Família' },
  { year: '2024', event: 'Continuidade das políticas de transferência de renda' },
];
