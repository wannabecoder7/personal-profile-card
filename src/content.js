// Personal profile and portfolio details extracted from Shikhardeep Meena's resume.
export const profile = {
  name: 'Shikhardeep Meena',
  role: 'Software Engineer — Backend & Automation (Software Development Engineer in Test)',
  employer: 'BestQ',
  email: 'shikhardeep34@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shikhardeep-meena-2b5582249/',
  initials: 'SM',
  intro: 'I build backend services, data workflows, and test automation, with experience across Java, Spring Boot, and PostgreSQL.',
  cardHeading: 'Software engineering & automation.',
  cardDescription: 'Building REST APIs, reliable data workflows, and reusable test automation.',
  aboutHeading: 'Backend systems, built with care.',
  about: 'I am a Software Engineer at BestQ, working across backend development and automation. My experience includes Spring Boot REST APIs, transactional contact-import pipelines, PostgreSQL data integrity, and reusable Selenium, Appium, and TestNG frameworks.',
};

export const skills = [
  { name: 'Java', detail: 'Built Spring Boot services and backend project systems.' },
  { name: 'Spring Boot', detail: 'Implemented REST APIs and an offline payment settlement backend.' },
  { name: 'PostgreSQL', detail: 'Designed normalized schemas, integrity controls, and a pgvector-backed store.' },
];

export const projects = [
  {
    name: 'DevPilot — AI-Powered Codebase Assistant',
    description: 'A RAG assistant that indexes GitHub repositories and generates codebase-grounded answers with file citations. It supports asynchronous indexing, semantic retrieval, streamed responses, and user-scoped access.',
    stack: ['Java 21', 'Spring Boot', 'Spring AI', 'PostgreSQL', 'pgvector', 'Spring Security', 'Next.js 16', 'React', 'TypeScript', 'Docker'],
    sourceUrl: '',
    liveUrl: '',
  },
  {
    name: 'UPI Offline Mesh — Offline Payment Settlement System',
    description: 'A Spring Boot backend that simulates offline peer-to-peer payments relayed through a mesh and settled after connectivity returns. It uses encrypted payment packets, idempotent settlement, and replay protection.',
    stack: ['Java', 'Spring Boot', 'JPA'],
    sourceUrl: 'https://github.com/wannabecoder7/UPI_Without_Internet',
    liveUrl: '',
  },
];

export function isSafeExternalUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
