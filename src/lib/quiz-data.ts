// Quiz baseado nos dados do IBGE - PNAD Contínua
// Fonte: https://www.ibge.gov.br/estatisticas/multidominio/condicoes-de-vida-desigualdade-e-pobreza.html

export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
  difficulty: 'facil' | 'medio' | 'dificil';
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Qual era a taxa de pobreza no Brasil em 2023, segundo a PNAD Contínua?',
    options: [
      '18,0%',
      '21,6%',
      '23,9%',
      '15,2%',
    ],
    correctIndex: 1,
    explanation: 'Em 2023, a taxa de pobreza no Brasil foi de 21,6%, uma redução em relação aos 23,9% registrados em 2022. Isso equivale a aproximadamente 45,4 milhões de pessoas abaixo da linha de pobreza.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'facil',
  },
  {
    id: 2,
    question: 'Em que ano a taxa de pobreza no Brasil atingiu seu maior valor na série histórica recente (2012-2023)?',
    options: [
      '2016',
      '2018',
      '2021',
      '2022',
    ],
    correctIndex: 2,
    explanation: 'Em 2021, a taxa de pobreza atingiu 22,1%, o maior valor da série, impactada pelos efeitos da pandemia de COVID-19 e pelo fim do Auxílio Emergencial. Já em 2022, subiu ainda mais para 23,9%.',
    source: 'IBGE - PNAD Contínua 2021/2022',
    difficulty: 'facil',
  },
  {
    id: 3,
    question: 'Qual região do Brasil possui a maior taxa de pobreza?',
    options: [
      'Norte',
      'Nordeste',
      'Sudeste',
      'Centro-Oeste',
    ],
    correctIndex: 1,
    explanation: 'O Nordeste possui a maior taxa de pobreza (38,2%) e extrema pobreza (15,8%) entre todas as regiões. A região Norte vem em segundo lugar com 32,5% de taxa de pobreza.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'facil',
  },
  {
    id: 4,
    question: 'O que significa o Índice de Gini?',
    options: [
      'Mede o crescimento econômico de um país',
      'Mede o grau de desigualdade de renda',
      'Mede a taxa de desemprego',
      'Mede o nível de escolaridade da população',
    ],
    correctIndex: 1,
    explanation: 'O Índice de Gini varia de 0 (igualdade perfeita) a 1 (desigualdade máxima). Quanto mais próximo de 1, maior a concentração de renda. O Brasil é um dos países mais desiguais do mundo.',
    source: 'IBGE - PNAD Contínua',
    difficulty: 'facil',
  },
  {
    id: 5,
    question: 'Qual foi o valor do Índice de Gini no Brasil em 2023?',
    options: [
      '0,539',
      '0,513',
      '0,527',
      '0,501',
    ],
    correctIndex: 2,
    explanation: 'O Índice de Gini em 2023 foi de 0,527, uma queda em relação ao pico de 0,539 em 2021, indicando leve redução na desigualdade de renda.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'medio',
  },
  {
    id: 6,
    question: 'Qual porcentagem da população brasileira sobrevive com até 1 salário mínimo por mês?',
    options: [
      '18,2%',
      '42,7%',
      '24,5%',
      '13,1%',
    ],
    correctIndex: 1,
    explanation: 'Somando as faixas "Até 1/2 SM" (18,2%) e "1/2 a 1 SM" (24,5%), temos 42,7% da população vivendo com até 1 salário mínimo, revelando a grave concentração de renda no Brasil.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'medio',
  },
  {
    id: 7,
    question: 'Qual região possui o maior rendimento médio mensal por domicílio?',
    options: [
      'Sudeste',
      'Sul',
      'Centro-Oeste',
      'Norte',
    ],
    correctIndex: 2,
    explanation: 'O Centro-Oeste possui o maior rendimento médio (R$ 3.010), seguido pelo Sudeste (R$ 2.890) e Sul (R$ 2.820). Isso se deve em parte à presença de servidores públicos em Brasília.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'medio',
  },
  {
    id: 8,
    question: 'Quantos milhões de pessoas estavam em situação de extrema pobreza no Brasil em 2023?',
    options: [
      'Aproximadamente 16 milhões',
      'Aproximadamente 10 milhões',
      'Aproximadamente 8 milhões',
      'Aproximadamente 21 milhões',
    ],
    correctIndex: 0,
    explanation: 'Com 7,8% da população em extrema pobreza e uma população de cerca de 203 milhões, estima-se aproximadamente 16 milhões de pessoas em situação de extrema pobreza em 2023.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'medio',
  },
  {
    id: 9,
    question: 'Em 2020, durante a pandemia, a taxa de pobreza caiu para 15,2%. Qual foi o principal motivo?',
    options: [
      'Crescimento econômico do país',
      'Programa Auxílio Emergencial do governo',
      'Aumento do emprego formal',
      'Redução da inflação',
    ],
    correctIndex: 1,
    explanation: 'A redução temporária da pobreza em 2020 ocorreu principalmente devido ao Auxílio Emergencial, que transferiu renda para milhões de famílias. Com o fim do programa, a pobreza voltou a subir em 2021.',
    source: 'IBGE - PNAD Contínua 2020',
    difficulty: 'medio',
  },
  {
    id: 10,
    question: 'Qual porcentagem dos domicílios brasileiros é considerada em condições inadequadas de moradia?',
    options: [
      '5,0%',
      '8,5%',
      '13,0%',
      '20,5%',
    ],
    correctIndex: 2,
    explanation: '13,0% dos domicílios brasileiros são considerados inadequados, ou seja, carecem de infraestrutura básica como saneamento, água encanada ou coleta de lixo. Outros 34,7% são semi-adequados.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'dificil',
  },
  {
    id: 11,
    question: 'Qual programa social atende o maior número de beneficiários no Brasil?',
    options: [
      'Bolsa Família',
      'Benefício de Prestação Continuada (BPC)',
      'Minha Casa Minha Vida',
      'Salário Mínimo (como referência de renda)',
    ],
    correctIndex: 3,
    explanation: 'O Salário Mínimo como referência de renda atinge 48,2 milhões de pessoas. O Bolsa Família atende 21,6 milhões de famílias, e o BPC atende 6,8 milhões de beneficiários.',
    source: 'IBGE - PNAD Contínua 2023 / Ministério da Cidadania',
    difficulty: 'dificil',
  },
  {
    id: 12,
    question: 'Qual é o nível de escolaridade mais frequente entre a população adulta brasileira?',
    options: [
      'Fundamental incompleto',
      'Superior completo',
      'Médio completo',
      'Fundamental completo',
    ],
    correctIndex: 2,
    explanation: 'O Ensino Médio completo é o nível mais frequente (30,2%), seguido pelo Fundamental incompleto (28,3%). Apenas 16,1% da população tem Ensino Superior completo.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'dificil',
  },
  {
    id: 13,
    question: 'Entre 2014 e 2016, a taxa de pobreza subiu de 14,3% para 17,3%. Qual foi o principal fator?',
    options: [
      'Recessão econômica e aumento do desemprego',
      'Fim de programas sociais',
      'Crescimento populacional acelerado',
      'Aumento da inflação de alimentos',
    ],
    correctIndex: 0,
    explanation: 'A crise econômica de 2015-2016 levou o Brasil à recessão, com aumento significativo do desemprego e queda da renda, elevando a taxa de pobreza de 14,3% para 17,3% em apenas dois anos.',
    source: 'IBGE - PNAD Contínua 2014-2016',
    difficulty: 'dificil',
  },
  {
    id: 14,
    question: 'Qual é a diferença de rendimento médio entre a região mais rica e a mais pobre do Brasil?',
    options: [
      'Aproximadamente R$ 800',
      'Aproximadamente R$ 1.200',
      'Aproximadamente R$ 1.630',
      'Aproximadamente R$ 2.000',
    ],
    correctIndex: 2,
    explanation: 'A diferença entre o Centro-Oeste (R$ 3.010) e o Nordeste (R$ 1.380) é de aproximadamente R$ 1.630, evidenciando a profunda desigualdade regional no Brasil.',
    source: 'IBGE - PNAD Contínua 2023',
    difficulty: 'dificil',
  },
  {
    id: 15,
    question: 'Em que ano o Brasil atingiu a menor taxa de pobreza da série histórica recente (2012-2023)?',
    options: [
      '2013',
      '2014',
      '2020',
      '2019',
    ],
    correctIndex: 1,
    explanation: 'Em 2014, a taxa de pobreza atingiu seu menor valor (14,3%) e a extrema pobreza caiu para 4,5%. Esse período coincidiu com o ciclo de crescimento econômico e expansão de programas sociais.',
    source: 'IBGE - PNAD Contínua 2014',
    difficulty: 'dificil',
  },
];

export const quizConfig = {
  title: 'Quiz IBGE — Condições de Vida no Brasil',
  subtitle: 'Teste seus conhecimentos sobre pobreza, desigualdade e condições de vida no Brasil',
  questionsPerRound: 10,
  passingScore: 60,
  sourceUrl: 'https://www.ibge.gov.br/estatisticas/multidominio/condicoes-de-vida-desigualdade-e-pobreza.html',
  sourceName: 'IBGE — PNAD Contínua',
};
