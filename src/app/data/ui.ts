import { L } from '../i18n';

/** Fixed interface labels (menu, buttons, section titles). */
export const ui = {
  skip: { fr: 'Aller au contenu', en: 'Skip to content' },
  nav: {
    about: { fr: 'À propos', en: 'About' },
    projects: { fr: 'Projets', en: 'Work' },
    skills: { fr: 'Stack', en: 'Stack' },
    experience: { fr: 'Parcours', en: 'Experience' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  menu: { fr: 'Menu', en: 'Menu' },
  langLabel: { fr: 'Langue', en: 'Language' },
  hero: {
    line1: { fr: 'Du besoin', en: 'From business' },
    line2: { fr: 'métier à', en: 'need to' },
    line3: { fr: 'l’appli', en: 'software' },
    line4: { fr: 'qui tourne.', en: 'that runs.' },
    seeProjects: { fr: 'Voir mes projets', en: 'See my work' },
    contactMe: { fr: 'Me contacter', en: 'Get in touch' },
    downloadCv: { fr: 'Mon CV', en: 'My CV' },
    scroll: { fr: 'Défiler', en: 'Scroll' },
  },
  stats: {
    apps: { fr: 'applications métier', en: 'business apps' },
    companies: { fr: 'entreprises', en: 'companies' },
    languages: { fr: 'langues parlées', en: 'languages spoken' },
    degree: { fr: 'ingénieure ENSA', en: 'ENSA engineer' },
  },
  sections: {
    about: { fr: 'À propos', en: 'About' },
    projects: { fr: 'Projets', en: 'Selected work' },
    projectsLead: {
      fr: 'Des applications métier qui digitalisent des circuits de traitement, de la base de données à l’écran.',
      en: 'Business applications that digitise processing workflows, from the database to the screen.',
    },
    skills: { fr: 'Stack', en: 'Stack' },
    skillsLead: {
      fr: 'Les outils avec lesquels je construis, du serveur à l’interface.',
      en: 'The tools I build with, from the server to the interface.',
    },
    experience: { fr: 'Parcours', en: 'Experience' },
    experienceLead: {
      fr: 'Chaque étape, traitée comme un dossier : ouvert, suivi, clôturé.',
      en: 'Each step, handled like a case file: opened, tracked, closed.',
    },
    education: { fr: 'Formation', en: 'Education' },
    certifications: { fr: 'Certifications', en: 'Certifications' },
    languages: { fr: 'Langues', en: 'Languages' },
    softSkills: { fr: 'Savoir-être', en: 'Soft skills' },
    contact1: { fr: 'Écrivons', en: 'Let’s write' },
    contact2: { fr: 'la suite.', en: 'what’s next.' },
    contactLead: {
      fr: 'Un projet, une question ou une opportunité ? Écrivez-moi.',
      en: 'A project, a question or an opportunity? Drop me a line.',
    },
  },
  project: {
    featured: { fr: 'Projet phare', en: 'Featured' },
    stack: { fr: 'Technologies', en: 'Tech stack' },
    code: { fr: 'Code source', en: 'Source code' },
    demo: { fr: 'Démo', en: 'Live demo' },
    enlarge: { fr: 'Agrandir la capture', en: 'Enlarge screenshot' },
    shotsNote: {
      fr: 'Captures réalisées avec des données fictives.',
      en: 'Screenshots taken with sample data.',
    },
    close: { fr: 'Fermer', en: 'Close' },
    prev: { fr: 'Capture précédente', en: 'Previous screenshot' },
    next: { fr: 'Capture suivante', en: 'Next screenshot' },
  },
  dossier: {
    file: { fr: 'Dossier', en: 'File' },
    current: { fr: 'En cours', en: 'In progress' },
    closed: { fr: 'Clôturé', en: 'Closed' },
    validated: { fr: 'Validé', en: 'Validated' },
  },
  contact: {
    email: { fr: 'E-mail', en: 'Email' },
    linkedin: { fr: 'LinkedIn', en: 'LinkedIn' },
    github: { fr: 'GitHub', en: 'GitHub' },
    copy: { fr: 'Copier', en: 'Copy' },
    copied: { fr: 'Copié !', en: 'Copied!' },
    devHint: {
      fr: 'Ajoutez votre e-mail et vos liens dans src/app/data/profile.ts (message visible uniquement en développement).',
      en: 'Add your email and links in src/app/data/profile.ts (only shown in development).',
    },
  },
  footer: {
    built: { fr: 'Conçu et développé avec Angular', en: 'Designed and built with Angular' },
    top: { fr: 'Haut de page', en: 'Back to top' },
  },
} satisfies Record<string, unknown>;

export type Ui = typeof ui;
export type { L };
