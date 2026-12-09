// Prefixo do endereço, vazio na raiz do domínio. O next/link aplica sozinho; <a> e next/image, não.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  url: "https://marciowendell.com.br",
  name: "Márcio Wendell",
  title: "Márcio Wendell · Portfólio",
  description:
    "Desenvolvedor full-stack AI-first em Recife (PE). Sistemas web de ponta a ponta, do Next.js à infraestrutura, construídos com agentes de IA e verificados por testes e arquitetura.",
};

export const profile = {
  role: "Desenvolvedor full-stack AI-first",
  location: "Recife, PE",
  education: "Graduando em Sistemas de Informação no CIn/UFPE, com conclusão prevista para 2027",
  tagline:
    "Construo sistemas web de ponta a ponta, do Next.js à infraestrutura, com agentes de IA no centro do processo e testes, arquitetura documentada e revisão conferindo o que eles entregam.",
  currentWork:
    "Atuo como desenvolvedor full-stack (PJ) na JOIN Tecnologia, alocado no time da Secretaria de Desenvolvimento Tecnológico de Pernambuco, onde cuido de sistemas da Secretaria da Mulher. Em paralelo, mantenho um design system próprio, a infraestrutura onde publico meus projetos e plugins do Claude Code que automatizam etapas do ciclo de software.",
};

export const contact = {
  email: "marcio.wendell.contact@gmail.com",
  github: "https://github.com/wenderu00",
  youtube: "https://www.youtube.com/@MW_JS_Testing",
  linkedin: "https://www.linkedin.com/in/marcio-wendell",
  cv: `${basePath}/curriculo-marcio-wendell.pdf`,
  // Hub: lista de todos os projetos, cada um no próprio subdomínio.
  projetos: "https://hub.marciowendell.com.br/",
};

export type ServiceIcon = "terminal" | "shield" | "flow" | "spark";

export const services: { icon: ServiceIcon; title: string; text: string }[] = [
  {
    icon: "terminal",
    title: "Desenvolvimento full-stack",
    text: "Interfaces em Next.js, React e Tailwind, APIs em NestJS e Effect-TS, banco PostgreSQL. Do layout ao deploy, com Clean Architecture, DDD, ADRs e C4 Model.",
  },
  {
    icon: "spark",
    title: "Desenvolvimento com agentes de IA",
    text: "Claude Code com subagentes, skills e hooks, saída validada por schema e revisores que conferem o trabalho antes de entregar: do requisito ao teste, à interface e à auditoria.",
  },
  {
    icon: "shield",
    title: "Qualidade e testes",
    text: "BDD com playwright-bdd, testes E2E, testes de mutação com Stryker, testes de carga com Artillery e análise com SonarQube e CodeScene.",
  },
  {
    icon: "flow",
    title: "Infraestrutura e CI/CD",
    text: "VPS própria com Docker, Caddy e nginx, imagens no GHCR, workflows reutilizáveis no GitHub Actions e pipelines no GitLab CI. Deploy também em Vercel, Render e Nomad.",
  },
];

export const stack = [
  { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "MapLibre"] },
  { group: "Back-end", items: ["NestJS", "Effect-TS", "PostgreSQL", "Supabase", "SQLite / Drizzle", "Elixir / Phoenix", "Python"] },
  { group: "IA", items: ["Claude Code", "Subagentes", "Zod / JSON Schema"] },
  { group: "Qualidade", items: ["Playwright", "Vitest", "Stryker"] },
  { group: "Infra/CI", items: ["Docker", "Caddy", "nginx", "GitHub Actions", "GitLab CI", "n8n"] },
];

export type ProjectLink = { label: string; href: string };

export const highlights = [
  { label: "Formação", value: "Sistemas de Informação, CIn/UFPE (2027)" },
  { label: "Foco", value: "Full-stack AI-first" },
  { label: "Objetivo", value: "Arquiteto de software especialista" },
];

export const featuredProjects: {
  kicker: string;
  // Emprego (vai para "Experiência profissional" no currículo) ou projeto.
  kind: "experiencia" | "projeto";
  period?: string;
  title: string;
  summary: string;
  points: string[];
  tech: string;
  links?: ProjectLink[];
}[] = [
  {
    kicker: "SETOR PÚBLICO · JOIN TECNOLOGIA",
    kind: "experiencia",
    period: "Desde nov/2025",
    title: "Sistemas da Secretaria da Mulher de PE",
    summary: "Observatório da Mulher, Empreende e Protege Mulher, sistemas do Governo de Pernambuco.",
    points: [
      "Desenvolvimento front-end com Next.js e Tailwind, incluindo a arquitetura do monorepo do Observatório da Mulher.",
      "Testes E2E com Playwright integrados a BDD, com tratamento de reCAPTCHA e gravação de vídeo.",
      "Pipelines no GitLab CI, imagens Docker, deploy em Nomad e análise de qualidade com SonarQube e CodeScene.",
      "Documentação da topologia de infraestrutura e análise de usabilidade do fluxo de boletim de ocorrência.",
    ],
    tech: "Next.js · NestJS · Playwright · Docker · GitLab CI · Nomad",
  },
  {
    kicker: "PRODUTO PRÓPRIO · CÓDIGO ABERTO",
    kind: "projeto",
    title: "@mw/ui e a plataforma dos meus projetos",
    summary:
      "Design system próprio, distribuído pelo registry do shadcn, e a infraestrutura onde publico todos os meus sites, cada um no próprio subdomínio.",
    points: [
      "Mais de 80 itens em React, Tailwind CSS v4 e Radix UI, com documentação navegável, 31 ADRs, changelog e um teste de consumidor no CI antes de cada release.",
      "VPS própria com Docker, Caddy e nginx servindo exports estáticos do Next.js, imagens no GHCR e deploy por workflows reutilizáveis do GitHub Actions.",
      "Hub que monta sozinho a lista de projetos a partir da API do GitHub.",
    ],
    tech: "React · Tailwind CSS v4 · Radix UI · shadcn registry · Docker · Caddy · GitHub Actions",
    links: [
      { label: "Documentação", href: "https://mwds.marciowendell.com.br/" },
      { label: "Código", href: "https://github.com/wenderu00/mwds" },
      { label: "Hub", href: "https://hub.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "IA NO DESENVOLVIMENTO · CÓDIGO ABERTO",
    kind: "projeto",
    title: "Semeadura de agentes",
    summary:
      "Plugins do Claude Code com times de subagentes que conferem o próprio trabalho com schema, auditor e evidência.",
    points: [
      "requisitos-pipeline: 7 subagentes transformam texto livre em user stories, casos de uso, regras de negócio e RNFs em YAML validados por schema.",
      "bdd-e2e-tester: 6 subagentes geram testes E2E BDD (Gherkin, Page Objects e Playwright) a partir desses requisitos, sem inventar seletores.",
      "padrao-digital-pe: 7 subagentes geram páginas Next.js no Design System do Governo de Pernambuco, e um validador reprova componente ou prop inventados.",
      "mwdx: subagentes auditam dezenas de repositórios, com achados por arquivo e linha, execução em container descartável e saída validada por Zod.",
      "estudio-video: subagentes transformam imagens em vídeo narrado, com um revisor que confere os quadros antes do render.",
    ],
    tech: "Claude Code · Subagentes · Zod · Playwright · Remotion",
    links: [
      { label: "requisitos-pipeline", href: "https://github.com/wenderu00/requisitos-pipeline" },
      { label: "bdd-e2e-tester", href: "https://github.com/wenderu00/bdd-e2e-tester" },
      { label: "padrao-digital-pe", href: "https://github.com/wenderu00/padrao-digital-pe" },
      { label: "mwdx", href: "https://github.com/wenderu00/mwdx" },
      { label: "estudio-video", href: "https://github.com/wenderu00/estudio-video" },
    ],
  },
  {
    kicker: "PRODUTO PRÓPRIO · COFUNDADOR · ENCERRADO",
    kind: "projeto",
    title: "BioQuest",
    summary:
      "Plataforma de questões de biologia, criada em sociedade com um professor com público de estudantes em Pernambuco. Fui cofundador e responsável técnico até o projeto ser descontinuado.",
    points: [
      "Front-end em Next.js na Vercel e back-end próprio em Effect-TS com PostgreSQL no Render, depois de migrar do Supabase.",
      "Modelo de carteira de créditos para viabilizar micropagamentos sem pagar taxa de gateway por transação.",
      "BDD em Gherkin em português, testes de mutação com Stryker, testes de carga com Artillery, CI/CD no GitHub Actions e guias (CLAUDE.md) para desenvolvimento com IA.",
    ],
    tech: "Next.js · Effect-TS · PostgreSQL · playwright-bdd · Stryker · Artillery",
  },
];

export const otherProjects: {
  kicker: string;
  title: string;
  text: string;
  tech: string;
  links?: ProjectLink[];
}[] = [
  {
    kicker: "DADOS PÚBLICOS",
    title: "Ônibus complementar de Jaboatão",
    text: "As 14 linhas do transporte complementar de Jaboatão dos Guararapes, a partir de dados obtidos pela LAI: busca por rua, trajetos com até uma troca e mapa com traçado aproximado sobre o OpenStreetMap.",
    tech: "Next.js · MapLibre · OpenStreetMap · Playwright",
    links: [
      { label: "Código", href: "https://github.com/wenderu00/mw-onibus-jaboatao" },
      { label: "Ver online", href: "https://onibus.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "CATÁLOGOS DIDÁTICOS",
    title: "Solana, Bitcoin e Ethereum",
    text: "Catálogos didáticos em português dos conceitos de cada rede, do básico ao avançado. O da Solana tem ainda trilha de aprendizado e glossário.",
    tech: "Next.js · TypeScript · @mw/ui",
    links: [
      { label: "Solana", href: "https://solana.marciowendell.com.br/" },
      { label: "Bitcoin", href: "https://bitcoin.marciowendell.com.br/" },
      { label: "Ethereum", href: "https://ethereum.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "ESTUDOS",
    title: "MW Algébrico",
    text: "Catálogo de conceitos de álgebra elementar para concursos, com exercícios cronometrados e análise de desempenho.",
    tech: "Next.js · TypeScript · Vitest · Playwright",
    links: [
      { label: "Código", href: "https://github.com/wenderu00/mw-algebrico" },
      { label: "Ver online", href: "https://algebrico.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "APP PESSOAL",
    title: "XPomodoro",
    text: "Timer pomodoro com o ciclo de feedback do Extreme Programming: feedback por ciclo, retrospectiva e XP.",
    tech: "React · TypeScript",
    links: [
      { label: "Código", href: "https://github.com/wenderu00/XPomodoro" },
      { label: "Ver online", href: "https://xpomodoro.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "JOGO WEB",
    title: "The Galadur",
    text: "Jogo incremental de estratégia medieval no navegador, com engine em TypeScript puro separada da UI e testada.",
    tech: "TypeScript · Vitest · Playwright",
    links: [
      { label: "Código", href: "https://github.com/wenderu00/the-galadur" },
      { label: "Jogar online", href: "https://galadur.marciowendell.com.br/" },
    ],
  },
  {
    kicker: "APP MOBILE",
    title: "Família em Ritmo",
    text: "App para organizar a rotina das crianças: API REST em Java 17 com Spring Boot e app em Flutter.",
    tech: "Java · Spring Boot · Flutter",
    links: [{ label: "Código", href: "https://github.com/wenderu00/familia_em_ritmo" }],
  },
];
