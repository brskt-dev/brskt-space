/**
 * UI labels, route segments and URL helpers.
 *
 * Every internal URL on the site is built here (or in src/lib/url.ts, which this
 * module re-exports). Components must never hand-write "/pt/..." strings.
 */
import { joinBase } from '../lib/url';
import { EXTERNAL_HINT } from '../lib/markdown-external-links.mjs';

export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const otherLang = (lang: Lang): Lang => (lang === 'pt' ? 'en' : 'pt');

/** BCP 47 tag used in <html lang>, hreflang and lang="" attributes. */
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
/** Open Graph locale. */
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };
/** Intl locale for date formatting. */
export const intlLocale: Record<Lang, string> = { pt: 'pt-BR', en: 'en-US' };

/* -------------------------------------------------------------------------- */
/* Route segments                                                             */
/* -------------------------------------------------------------------------- */

export type PageKey = 'home' | 'about' | 'projects' | 'articles' | 'devPartner' | 'resume';
export type PublicationType = 'product' | 'article' | 'experiment' | 'service';
/** Listing section a publication type belongs to. */
export type SectionKey = 'projects' | 'articles';

export const segments: Record<PageKey, Record<Lang, string>> = {
  home: { pt: '', en: '' },
  about: { pt: 'sobre', en: 'about' },
  projects: { pt: 'projetos', en: 'projects' },
  articles: { pt: 'artigos', en: 'articles' },
  /** Landing of the "Dev parceiro" service (copy in src/content/pages/dev-partner/). */
  devPartner: { pt: 'servicos/dev-parceiro', en: 'services/dev-partner' },
  /** Unlisted résumé (ResumeView): no nav link, not in the sitemap, noindex. */
  resume: { pt: 'curriculo', en: 'resume' },
};

export const sectionForType = (type: PublicationType): SectionKey =>
  type === 'article' ? 'articles' : 'projects';

/** A language-independent reference to a page; resolved to a URL per language. */
export type PageRef =
  | { kind: 'page'; page: PageKey }
  | { kind: 'publication'; type: PublicationType; slug: string };

/** Path (with base, trailing slash) of a page in a language. e.g. pathFor('pt','about') → /pt/sobre/ */
export function pathFor(lang: Lang, page: PageKey): string {
  return joinBase(lang, segments[page][lang]);
}

/** Path of a publication. e.g. publicationUrl('en','product','conta-comigo') → /en/projects/conta-comigo/ */
export function publicationUrl(lang: Lang, type: PublicationType, slug: string): string {
  return joinBase(lang, segments[sectionForType(type)][lang], slug);
}

/** Resolve a PageRef to a path in the given language. */
export function urlFor(lang: Lang, ref: PageRef): string {
  return ref.kind === 'page' ? pathFor(lang, ref.page) : publicationUrl(lang, ref.type, ref.slug);
}

/** The equivalent page in the other language (used by the language switcher + hreflang). */
export function alternateUrl(lang: Lang, ref: PageRef): string {
  return urlFor(otherLang(lang), ref);
}

/** Root language chooser (x-default). */
export const rootUrl = (): string => joinBase();

/* -------------------------------------------------------------------------- */
/* UI strings                                                                 */
/* -------------------------------------------------------------------------- */

const strings = {
  'a11y.skip': { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  'a11y.mainNav': { pt: 'Navegação principal', en: 'Main navigation' },
  'a11y.homeLink': { pt: 'Bruno Anhezini, página inicial', en: 'Bruno Anhezini, home page' },
  'a11y.external': EXTERNAL_HINT,
  'a11y.switchLang': { pt: 'Read in English', en: 'Ler em português' },
  'a11y.switchLangShort': { pt: 'EN', en: 'PT' },
  'a11y.contactLinks': { pt: 'Contato', en: 'Contact' },

  'nav.home': { pt: 'Início', en: 'Home' },
  'nav.projects': { pt: 'Projetos', en: 'Projects' },
  'nav.articles': { pt: 'Artigos', en: 'Articles' },
  'nav.about': { pt: 'Sobre', en: 'About' },

  'footer.contact': { pt: 'contato:', en: 'contact:' },
  'footer.linkedin': { pt: 'LinkedIn', en: 'LinkedIn' },
  'footer.github': { pt: 'GitHub', en: 'GitHub' },
  'footer.source': { pt: 'Código do site', en: 'Site source' },
  'footer.ctaKicker': { pt: '// abrindo um canal', en: '// opening a channel' },
  'footer.ctaTitle': { pt: 'Bora trocar ideia?', en: 'Want to chat?' },
  'footer.ctaText': {
    pt: 'Vaga, código, dúvida de carreira ou só um oi: manda mensagem.',
    en: 'A role, some code, a career question or just hi: drop me a line.',
  },
  'footer.orEmail': { pt: 'ou por e-mail:', en: 'or by email:' },
  'footer.builtWith': { pt: 'Feito com Astro e muito CSS.', en: 'Built with Astro and a lot of CSS.' },

  'home.prompt': { pt: 'whoami', en: 'whoami' },
  'home.photoAlt': { pt: 'Foto de Bruno Anhezini', en: 'Photo of Bruno Anhezini' },
  'home.ctaProjects': { pt: 'Ver missões', en: 'See missions' },
  'home.aboutLink': { pt: 'Sobre mim', en: 'About me' },
  'home.linkedin': { pt: 'Me chama no LinkedIn', en: 'Find me on LinkedIn' },
  'home.projectsKicker': { pt: '// missões em andamento', en: '// missions in progress' },
  'home.projects': { pt: 'Projetos', en: 'Projects' },
  'home.projectsSub': { pt: 'O que eu tô construindo.', en: 'What I’m building.' },
  'home.articlesKicker': { pt: '// diário de bordo', en: '// ship’s log' },
  'home.articles': { pt: 'Artigos', en: 'Articles' },
  'home.articlesSub': {
    pt: 'Problemas que resolvi, com código, decisões e trade-offs.',
    en: 'Problems I’ve solved, with code, decisions and trade-offs.',
  },
  'home.stackKicker': { pt: '// equipamento de bordo', en: '// onboard gear' },
  'home.stack': { pt: 'Ferramentas do dia a dia', en: 'Day-to-day tools' },
  'home.allProjects': { pt: 'Ver todos', en: 'View all' },
  'home.allArticles': { pt: 'Ver todos', en: 'View all' },
  'home.soon': { pt: 'em breve', en: 'soon' },
  'home.slotSoon': { pt: 'em órbita', en: 'in orbit' },
  'home.projectsSoon': { pt: 'Mais projetos a caminho.', en: 'More projects on the way.' },
  'home.articlesSoon': {
    pt: 'Os primeiros artigos estão saindo do forno.',
    en: 'The first articles are coming out of the oven.',
  },

  'reactions.kicker': { pt: '// sinal da tripulação', en: '// signal from the crew' },
  'reactions.title': { pt: 'Reações e comentários', en: 'Reactions and comments' },
  'reactions.sub': {
    pt: 'Deixa um emoji ou um comentário. É só entrar com a sua conta do GitHub.',
    en: 'Leave an emoji or a comment. Just sign in with your GitHub account.',
  },
  'reactions.noscript': {
    pt: 'As reações precisam de JavaScript. Você também pode participar direto nas Discussions:',
    en: 'Reactions need JavaScript. You can also join in directly on Discussions:',
  },
  'about.kicker': { pt: '// ficha da tripulação', en: '// crew file' },
  'about.storyKicker': { pt: '// a versão curta', en: '// the short version' },
  'about.story': { pt: 'Rota até aqui', en: 'The route so far' },
  'about.expKicker': { pt: '// diário de missões', en: '// mission log' },
  'about.details': { pt: 'Ver detalhes', en: 'See details' },
  'about.skillsKicker': { pt: '// painel de controle', en: '// control panel' },
  'about.moreKicker': { pt: '// base e comunicação', en: '// base and comms' },
  'about.contactKicker': { pt: '// frequências abertas', en: '// open frequencies' },
  'about.experience': { pt: 'Experiência', en: 'Experience' },
  'about.skills': { pt: 'Competências', en: 'Skills' },
  'about.education': { pt: 'Formação', en: 'Education' },
  'about.languages': { pt: 'Idiomas', en: 'Languages' },
  'about.contact': { pt: 'Contato', en: 'Contact' },
  'about.photoAlt': { pt: 'Foto de Bruno Anhezini', en: 'Photo of Bruno Anhezini' },
  'about.tech': { pt: 'Tecnologias', en: 'Technologies' },
  'about.present': { pt: 'atual', en: 'present' },
  'about.email': { pt: 'E-mail', en: 'Email' },
  'about.phone': { pt: 'Telefone / WhatsApp', en: 'Phone / WhatsApp' },
  'about.linkedin': { pt: 'LinkedIn', en: 'LinkedIn' },
  'about.github': { pt: 'GitHub', en: 'GitHub' },
  'about.location': { pt: 'Localização', en: 'Location' },

  'projects.title': { pt: 'Projetos', en: 'Projects' },
  'projects.description': { pt: 'Projetos em que estou trabalhando.', en: 'Projects I’m working on.' },
  'articles.title': { pt: 'Artigos', en: 'Articles' },
  'articles.description': {
    pt: 'Artigos técnicos.',
    en: 'Technical articles.',
  },
  'pub.back.projects': { pt: 'voltar para projetos', en: 'back to projects' },
  'pub.back.articles': { pt: 'voltar para artigos', en: 'back to articles' },
  'pub.links': { pt: 'Links', en: 'Links' },
  'pub.tags': { pt: 'Tags', en: 'Tags' },
  'pub.stats': { pt: 'Em números', en: 'By the numbers' },
  'pub.toc': { pt: 'Nesta página', en: 'On this page' },
  'pub.galleryKicker': { pt: '// telas reais, dados fictícios', en: '// real screens, fictional data' },
  'pub.gallery': { pt: 'Por dentro', en: 'Inside' },
  'pub.stackKicker': { pt: '// equipamento da missão', en: '// mission gear' },
  'pub.stack': { pt: 'Stack', en: 'Stack' },
  'pub.serviceLanding': { pt: 'Ver todos os detalhes', en: 'See all the details' },
  'meta.type': { pt: 'tipo', en: 'type' },
  'meta.status': { pt: 'status', en: 'status' },
  'meta.date': { pt: 'publicado', en: 'published' },
  'meta.updated': { pt: 'atualizado', en: 'updated' },
  'meta.readingTime': { pt: '{n} min de leitura', en: '{n} min read' },

  'type.product': { pt: 'produto', en: 'product' },
  'type.article': { pt: 'artigo', en: 'article' },
  'type.experiment': { pt: 'experimento', en: 'experiment' },
  'type.service': { pt: 'serviço', en: 'service' },

  'status.in-development': { pt: 'em desenvolvimento', en: 'in development' },
  'status.demo': { pt: 'demo no ar', en: 'demo live' },
  'status.live': { pt: 'no ar', en: 'live' },
  'status.paused': { pt: 'pausado', en: 'paused' },
  'status.archived': { pt: 'arquivado', en: 'archived' },
  'status.running': { pt: 'em andamento', en: 'running' },
  'status.concluded': { pt: 'concluído', en: 'concluded' },
  'status.available': { pt: 'disponível para contratação', en: 'available for hire' },

  'service.name': { pt: 'Dev parceiro', en: 'Dev partner' },
  'service.whatsapp': { pt: 'Conversar pelo WhatsApp', en: 'Chat on WhatsApp' },
  'service.perMonth': { pt: 'por mês', en: 'per month' },
  'service.ogAlt': {
    pt: 'Dev parceiro, disponível para contratação: consultoria e desenvolvimento contínuo com Bruno Anhezini.',
    en: 'Dev partner, available for hire: ongoing consulting and development with Bruno Anhezini.',
  },
  'service.sticky': { pt: 'Bora conversar?', en: 'Shall we talk?' },
  'service.recognizeKicker': { pt: '// sinais de que dá pra melhorar', en: '// signs it could be better' },
  'service.doesKicker': { pt: '// o que entra no trabalho', en: '// what the work covers' },
  'service.howKicker': { pt: '// como a missão anda', en: '// how the mission runs' },
  'service.aiKicker': { pt: '// IA no time, decisão comigo', en: '// AI on the team, decisions with me' },
  'service.aiLabel': { pt: 'a IA acelera', en: 'AI speeds up' },
  'service.meLabel': { pt: 'fica comigo', en: 'stays with me' },
  'service.whoKicker': { pt: '// quem pilota', en: '// who’s flying' },
  'service.whoLink': { pt: 'Minha trajetória', en: 'My background' },
  'service.conditionsKicker': { pt: '// combinado não sai caro', en: '// the deal, upfront' },
  /** HUD label on the hero picture (decorative). */
  'service.roverHud': { pt: 'rover em missão', en: 'rover on a mission' },
  'service.sourceLabel': { pt: 'Fonte', en: 'Source' },
  'service.faqKicker': { pt: '// perguntas frequentes', en: '// frequently asked' },
  'service.howLink': { pt: 'Ver como funciona', en: 'See how it works' },
  'service.homeCta': { pt: 'Conhecer o Dev parceiro', en: 'Explore Dev partner' },

  'resume.title': { pt: 'Currículo', en: 'Résumé' },
  'resume.description': {
    pt: 'Currículo de Bruno Anhezini, desenvolvedor full stack .NET.',
    en: 'Résumé of Bruno Anhezini, full-stack .NET developer.',
  },
  'resume.unlisted': {
    pt: 'Página não listada: fica fora do menu, do sitemap e dos buscadores.',
    en: 'Unlisted page: not in the menu, the sitemap or search engines.',
  },
  'resume.export': {
    pt: 'Pra exportar: Imprimir (Ctrl+P ou ⌘P), “Salvar como PDF”, papel A4, sem cabeçalhos e rodapés.',
    en: 'To export: Print (Ctrl+P or ⌘P), “Save as PDF”, A4 paper, no headers and footers.',
  },
  'resume.summary': { pt: 'Resumo', en: 'Summary' },
  'resume.experience': { pt: 'Experiência profissional', en: 'Professional experience' },
  'resume.projects': { pt: 'Projetos', en: 'Projects' },
  'resume.skills': { pt: 'Competências técnicas', en: 'Technical skills' },
  'resume.education': { pt: 'Formação acadêmica', en: 'Education' },
  'resume.languages': { pt: 'Idiomas', en: 'Languages' },
  'resume.tech': { pt: 'Tecnologias', en: 'Technologies' },
  'resume.present': { pt: 'Atual', en: 'Present' },

  'notfound.title': { pt: 'Perdido no espaço', en: 'Lost in space' },
  'notfound.text': {
    pt: 'Essa página saiu de órbita, ou nunca existiu.',
    en: 'This page drifted out of orbit, or never existed.',
  },
  'notfound.cta': { pt: 'Voltar para a base', en: 'Back to base' },

  'chooser.title': { pt: 'Escolha o idioma', en: 'Choose a language' },
  'chooser.kicker': { pt: '// selecione a frequência', en: '// pick a frequency' },
} as const satisfies Record<string, Record<Lang, string>>;

export type UiKey = keyof typeof strings;

export function t(lang: Lang, key: UiKey): string {
  return strings[key][lang];
}

export const typeLabel = (lang: Lang, type: PublicationType) => t(lang, `type.${type}` as UiKey);
export const statusLabel = (lang: Lang, status: string) => {
  const key = `status.${status}` as UiKey;
  return key in strings ? t(lang, key) : status;
};

/** Localized "1 out. 2026" / "Oct 1, 2026" (UTC; content dates have no time component). */
export function formatDate(lang: Lang, date: Date): string {
  return new Intl.DateTimeFormat(intlLocale[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** ISO yyyy-mm-dd for <time datetime>. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
