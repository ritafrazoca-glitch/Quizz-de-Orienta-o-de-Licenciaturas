import { Course, Question, Result } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "O que te parece mais interessante?",
    options: [
      { id: '1a', text: "A) Perceber como funcionam os algoritmos do TikTok ou da Netflix", course: Course.DATA_SCIENCE },
      { id: '1b', text: "B) Perceber como as empresas usam dados para tomar decisões", course: Course.INFO_MANAGEMENT },
      { id: '1c', text: "C) Criar apps, sites ou sistemas digitais", course: Course.INFO_SYSTEMS }
    ]
  },
  {
    id: 2,
    text: "Imagina que tens muitos dados sobre utilizadores de uma app. Qual destas ideias faz mais sentido?",
    options: [
      { id: '2a', text: "A) Quanto mais dados tens, mais fácil fica encontrar padrões e prever comportamentos", course: Course.DATA_SCIENCE },
      { id: '2b', text: "B) Quanto mais dados tens, mais importante é saber organizá-los bem antes de os analisar", course: Course.INFO_MANAGEMENT },
      { id: '2c', text: "C) Quanto mais dados tens, mais importante é ter um sistema rápido e seguro para os guardar", course: Course.INFO_SYSTEMS }
    ]
  },
  {
    id: 3,
    text: "Qual destas coisas combina mais contigo?",
    options: [
      { id: '3a', text: "A) Gosto de tecnologia e de criar coisas digitais", course: Course.INFO_SYSTEMS },
      { id: '3b', text: "B) Gosto de lógica, números e padrões", course: Course.DATA_SCIENCE },
      { id: '3c', text: "C) Gosto de perceber como funcionam as empresas", course: Course.INFO_MANAGEMENT }
    ]
  },
  {
    id: 4,
    text: "Qual destas opções tem o valor maior?",
    options: [
      { id: '4a', text: "A) 10% de 1000", course: Course.INFO_MANAGEMENT },
      { id: '4b', text: "B) 20% de 500", course: Course.INFO_SYSTEMS },
      { id: '4c', text: "C) Têm exatamente o mesmo valor", course: Course.DATA_SCIENCE }
    ]
  },
  {
    id: 5,
    text: "Se tivesses de escolher um projeto, qual escolhias?",
    options: [
      { id: '5a', text: "A) Analisar dados de uma empresa e ajudar a melhorar resultados", course: Course.INFO_MANAGEMENT },
      { id: '5b', text: "B) Criar uma app ou um sistema digital", course: Course.INFO_SYSTEMS },
      { id: '5c', text: "C) Criar um modelo que prevê resultados com base em dados", course: Course.DATA_SCIENCE }
    ]
  },
  {
    id: 6,
    text: "Qual destes números continua melhor a sequência? 2 – 4 – 8 – 16 – ?",
    options: [
      { id: '6a', text: "A) 18", course: Course.INFO_MANAGEMENT },
      { id: '6b', text: "B) 24", course: Course.INFO_SYSTEMS },
      { id: '6c', text: "C) 32", course: Course.DATA_SCIENCE }
    ]
  },
  {
    id: 7,
    text: "Quando pensas no futuro, o que te chama mais a atenção?",
    options: [
      { id: '7a', text: "A) Tecnologia e programação", course: Course.INFO_SYSTEMS },
      { id: '7b', text: "B) Inteligência artificial", course: Course.DATA_SCIENCE },
      { id: '7c', text: "C) Negócios e estratégia", course: Course.INFO_MANAGEMENT }
    ]
  },
  {
    id: 8,
    text: "Uma app tem 1000 utilizadores: 200 usam todos os dias, 500 usam 1 vez por semana e 300 quase nunca usam. Se tivesses de analisar esta app, em que grupo faz mais sentido focar primeiro?",
    options: [
      { id: '8a', text: "A) Perceber melhor os 200 utilizadores que usam todos os dias", course: Course.DATA_SCIENCE },
      { id: '8b', text: "B) Perceber porque é que 300 quase nunca usam a app", course: Course.INFO_SYSTEMS },
      { id: '8c', text: "C) Perceber o comportamento dos 500 que usam 1 vez por semana", course: Course.INFO_MANAGEMENT }
    ]
  },
  {
    id: 9,
    text: "Imagina que tens muitos dados sobre utilizadores de uma app. O que fazias primeiro?",
    options: [
      { id: '9a', text: "A) Usava os dados para melhorar a empresa", course: Course.INFO_MANAGEMENT },
      { id: '9b', text: "B) Criava um sistema para organizar esses dados", course: Course.INFO_SYSTEMS },
      { id: '9c', text: "C) Tentava descobrir padrões nesses dados", course: Course.DATA_SCIENCE }
    ]
  },
  {
    id: 10,
    text: "Uma app está muito lenta. Qual destas coisas faz mais sentido perceber primeiro?",
    options: [
      { id: '10a', text: "A) O que está a causar o problema no sistema", course: Course.INFO_SYSTEMS },
      { id: '10b', text: "B) Quantas pessoas usam a app", course: Course.DATA_SCIENCE },
      { id: '10c', text: "C) Quanto dinheiro a empresa está a perder", course: Course.INFO_MANAGEMENT }
    ]
  },
  {
    id: 12,
    text: "O que achas mais interessante aprender na faculdade?",
    options: [
      { id: '12a', text: "A) Gestão, estratégia e decisão baseada em dados", course: Course.INFO_MANAGEMENT },
      { id: '12b', text: "B) Inteligência artificial, estatística e análise de dados", course: Course.DATA_SCIENCE },
      { id: '12c', text: "C) Programação, sistemas e desenvolvimento de software", course: Course.INFO_SYSTEMS }
    ]
  },
  {
    id: 14,
    text: "Qual destas frases combina mais contigo?",
    options: [
      { id: '14a', text: "A) Gosto de perceber como a tecnologia funciona", course: Course.INFO_SYSTEMS },
      { id: '14b', text: "B) Gosto de perceber como melhorar empresas", course: Course.INFO_MANAGEMENT },
      { id: '14c', text: "C) Gosto de perceber o que os dados escondem", course: Course.DATA_SCIENCE }
    ]
  },
  {
    id: 15,
    text: "O que te motiva mais numa futura carreira?",
    options: [
      { id: '15a', text: "A) Ajudar empresas a tomar melhores decisões", course: Course.INFO_MANAGEMENT },
      { id: '15b', text: "B) Criar tecnologia que as pessoas usam todos os dias", course: Course.INFO_SYSTEMS },
      { id: '15c', text: "C) Trabalhar com inteligência artificial e dados", course: Course.DATA_SCIENCE }
    ]
  }
];

export const RESULTS: Record<Course, Result> = {
  [Course.DATA_SCIENCE]: {
    course: Course.DATA_SCIENCE,
    title: "Ciência de Dados",
    description: "O teu resultado: Ciência de Dados\n\nTens um perfil muito ligado à lógica, à análise e à inteligência artificial. Gostas de descobrir padrões nos dados e resolver problemas mais complexos.",
    image: "",
    url: "https://novaims.unl.pt/pt/ensino/cursos/licenciaturas/ciencia-de-dados/"
  },
  [Course.INFO_MANAGEMENT]: {
    course: Course.INFO_MANAGEMENT,
    title: "Gestão de Informação",
    description: "O teu resultado: Gestão de Informação\n\nTens um perfil muito ligado à estratégia e ao mundo das empresas. Gostas de usar dados para ajudar a tomar decisões e melhorar resultados.",
    image: "",
    url: "https://novaims.unl.pt/pt/ensino/cursos/licenciaturas/gestao-de-informacao/"
  },
  [Course.INFO_SYSTEMS]: {
    course: Course.INFO_SYSTEMS,
    title: "Sistemas e Tecnologias de Informação",
    description: "O teu resultado: Sistemas e Tecnologias de Informação\n\nTens um perfil muito ligado à tecnologia e à criação de coisas digitais. Gostas de perceber como funcionam apps, sites e sistemas.",
    image: "",
    url: "https://novaims.unl.pt/pt/ensino/cursos/licenciaturas/sistemas-e-tecnologias-de-informacao/"
  }
};
