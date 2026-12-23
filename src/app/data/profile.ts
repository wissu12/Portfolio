import { L } from '../i18n';

/*
 * ─────────────────────────────────────────────────────────────
 *  Tout le contenu du portfolio est ici. Modifiez ce fichier :
 *  la mise en page se met à jour toute seule.
 *  Chaque texte a une version française (fr) et anglaise (en).
 *  Les champs laissés vides ('') ne sont pas affichés.
 * ─────────────────────────────────────────────────────────────
 */

export interface Shot {
  src: string;
  alt: L;
  caption: L;
}

export interface Project {
  id: string;
  name: L | string;
  context: L;
  summary: L;
  highlights: L[];
  stack: string[];
  shots: Shot[];
  /** Short code shown on the card when there are no screenshots. */
  monogram: string;
  repo: string;
  demo: string;
}

export interface SkillGroup {
  title: L;
  items: string[];
}

export interface Experience {
  /** Short code shown on the dossier ticket, e.g. SRM-2026. */
  code: string;
  /** true = shown with the « En cours » stamp. */
  current: boolean;
  org: string;
  role: L;
  period: L;
  place: L;
  /** Optional sub-projects, each with its own bullet points. */
  groups: { title: L; points: L[] }[];
  points: L[];
  /** Outils et compétences mis en avant pour cette expérience. */
  tags?: string[];
}

export interface Education {
  code: string;
  degree: L;
  school: string;
  period: string;
  place: L;
}

export const profile = {
  name: 'Wissal El Ouafy',
  /* Lettres du logo en haut à gauche (pensez aussi à public/favicon.svg). */
  initials: 'WE',

  role: {
    fr: 'Développeuse Java Full Stack · Ingénieure logicielle',
    en: 'Java Full-Stack Developer · Software Engineer',
  } as L,

  location: { fr: 'Béni Mellal, Maroc', en: 'Béni Mellal, Morocco' } as L,

  /* Photo placée dans public/ ; laissez '' pour ne pas l'afficher. */
  photo: 'photo.jpg',

  intro: {
    fr: "Ingénieure en génie informatique, je conçois et développe des applications métier avec Java, Spring Boot et Angular : des outils qui digitalisent les circuits de traitement et rendent chaque dossier traçable.",
    en: 'A computer engineer, I design and build business applications with Java, Spring Boot and Angular: tools that digitise processing workflows and make every case traceable.',
  } as L,

  about: [
    {
      fr: "Diplômée de l'École Nationale des Sciences Appliquées de Tétouan en génie informatique, je suis aujourd'hui ingénieure logicielle à la SRM Béni Mellal-Khénifra. J'y conçois des applications qui remplacent des circuits papier : demandes RH, suivi des délais de paiement, traitement des factures, gestion du parc automobile.",
      en: 'I graduated in computer engineering from the École Nationale des Sciences Appliquées in Tétouan, and I am now a software engineer at SRM Béni Mellal-Khénifra. There I design applications that replace paper-based workflows: HR requests, payment-delay tracking, invoice processing and vehicle fleet management.',
    },
    {
      fr: "Avant cela, chez DHL Express à Casablanca, j'ai géré les applications opérationnelles de la région Maghreb, automatisé des rapports et la transmission des données douanières vers le système BADR, et coordonné les communications réseau (NCG) pour le Maroc, l'Algérie et la Tunisie. Pendant mes études, j'ai fait de la data science et de l'IA chez NTT DATA, notamment sur des images satellitaires.",
      en: 'Before that, at DHL Express in Casablanca, I managed operational applications for the Maghreb region, automated reporting and the transfer of customs data to the BADR system, and coordinated network (NCG) communications for Morocco, Algeria and Tunisia. During my studies I worked on data science and AI at NTT DATA, including satellite imagery.',
    },
  ] as L[],

  /* Laissez vide ('') ce que vous ne voulez pas afficher. */
  contact: {
    email: 'mrs.wissalelouafy@gmail.com',
    linkedin: 'https://www.linkedin.com/in/wissal-el-ouafy-33b7841a0',
    github: 'https://github.com/wissu12',
    /* Chemin d'un CV placé dans le dossier public/ */
    cv: 'Wissal_El_Ouafy_CV.pdf',
  },
};

export const skills: SkillGroup[] = [
  {
    title: { fr: 'Backend', en: 'Back end' },
    items: ['Java', 'Spring Boot', 'Spring Security & JWT', 'Spring Cloud / Eureka', 'NestJS', 'Laravel'],
  },
  {
    title: { fr: 'Frontend', en: 'Front end' },
    items: ['Angular', 'TypeScript', 'HTML / CSS', 'Bootstrap', 'Chart.js'],
  },
  {
    title: { fr: 'Architecture & API', en: 'Architecture & APIs' },
    items: ['API REST', 'MVC', 'POO', 'UML', 'Design patterns', 'Microservices'],
  },
  {
    title: { fr: 'Bases de données', en: 'Databases' },
    items: ['MySQL', 'PostgreSQL', 'JPA / Hibernate', 'TypeORM'],
  },
  {
    title: { fr: 'Data & IA', en: 'Data & AI' },
    items: ['Python', 'Machine learning', 'Deep learning', 'TensorFlow', 'Traitement d’image', 'Excel VBA & Power Query'],
  },
  {
    title: { fr: 'Outils', en: 'Tools' },
    items: ['Git', 'Maven', 'Docker', 'Postman', 'IntelliJ IDEA'],
  },
  {
    title: { fr: 'Méthodes & qualité', en: 'Methods & quality' },
    items: ['Agile (Scrum)', 'Jira', 'Trello', 'Tests unitaires', 'Tests d’intégration', 'Débogage'],
  },
];

/* Langues parlées, affichées sous les compétences. */
export const languages: { name: L; level: L }[] = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Langue maternelle', en: 'Native' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Intermédiaire (B2)', en: 'Upper intermediate (B2)' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Intermédiaire', en: 'Intermediate' } },
];

export const softSkills: L[] = [
  { fr: 'Esprit d’innovation', en: 'Innovative' },
  { fr: 'Esprit analytique', en: 'Analytical mind' },
  { fr: 'Résolution de problèmes', en: 'Problem solving' },
  { fr: 'Communication persuasive', en: 'Persuasive communication' },
  { fr: 'Aisance relationnelle', en: 'People skills' },
];

export const projects: Project[] = [
  {
    id: 'parc-auto',
    name: 'Parc Auto',
    monogram: 'PA',
    context: { fr: 'SRM Béni Mellal-Khénifra', en: 'SRM Béni Mellal-Khénifra' },
    summary: {
      fr: "Gestion du parc automobile : un agent demande un véhicule pour une mission, son responsable valide, le gestionnaire attribue le véhicule, puis contrôle son état au retour.",
      en: 'Vehicle fleet management: an agent requests a vehicle for a mission, their manager approves it, the fleet manager assigns a vehicle, then checks its condition when it comes back.',
    },
    highlights: [
      {
        fr: 'Circuit de validation selon l’organigramme, avec quatre profils : agent, responsable, gestionnaire, administrateur',
        en: 'Approval flow that follows the org chart, with four profiles: agent, manager, fleet manager, administrator',
      },
      {
        fr: 'État des lieux au départ et au retour : compteur, carburant, photos et schéma de dommages interactif',
        en: 'Check-out and check-in inspection: mileage, fuel, photos and an interactive damage diagram',
      },
      {
        fr: 'Tableaux de bord par rôle, inventaire filtrable et export des véhicules',
        en: 'Role-based dashboards, a filterable inventory and vehicle export',
      },
      {
        fr: 'Sécurité : JWT, verrouillage après 5 échecs de connexion, session de 8 h',
        en: 'Security: JWT, lockout after 5 failed logins, 8-hour sessions',
      },
    ],
    stack: ['Angular 20', 'Spring Boot 4', 'Java 21', 'Spring Security', 'JWT', 'MySQL'],
    shots: [
      {
        src: 'projects/parc-auto/dashboard.jpg',
        alt: { fr: 'Tableau de bord du gestionnaire', en: 'Fleet manager dashboard' },
        caption: { fr: 'Tableau de bord du gestionnaire', en: 'Fleet manager dashboard' },
      },
      {
        src: 'projects/parc-auto/inspection.jpg',
        alt: {
          fr: 'Contrôle du véhicule rendu, avec dommages signalés sur le schéma',
          en: 'Returned vehicle check, with reported damage on the diagram',
        },
        caption: { fr: 'Contrôle au retour : schéma de dommages', en: 'Return check: damage diagram' },
      },
      {
        src: 'projects/parc-auto/vehicules.jpg',
        alt: { fr: 'Inventaire du parc avec filtres', en: 'Fleet inventory with filters' },
        caption: { fr: 'Inventaire du parc', en: 'Fleet inventory' },
      },
      {
        src: 'projects/parc-auto/login.jpg',
        alt: { fr: 'Écran de connexion', en: 'Sign-in screen' },
        caption: { fr: 'Connexion par matricule', en: 'Sign-in with employee ID' },
      },
    ],
    repo: '',
    demo: '',
  },
  {
    id: 'portail-rh',
    name: { fr: 'Portail RH', en: 'HR portal' },
    monogram: 'RH',
    context: { fr: 'SRM Béni Mellal-Khénifra', en: 'SRM Béni Mellal-Khénifra' },
    summary: {
      fr: 'Portail qui centralise les demandes des collaborateurs : congés, absences, attestations et demandes administratives.',
      en: 'A portal that brings together staff requests: leave, absences, certificates and administrative requests.',
    },
    highlights: [
      { fr: 'Suivi, validation et traçabilité de chaque demande', en: 'Tracking, approval and traceability for every request' },
      { fr: 'Architecture en microservices avec découverte de services Eureka', en: 'Microservice architecture with Eureka service discovery' },
    ],
    stack: ['Spring Boot', 'Spring Cloud', 'Eureka', 'Angular', 'MySQL'],
    shots: [],
    repo: '',
    demo: '',
  },
  {
    id: 'delais-paiement',
    name: { fr: 'Délais de paiement', en: 'Payment delays' },
    monogram: 'DP',
    context: { fr: 'SRM Béni Mellal-Khénifra', en: 'SRM Béni Mellal-Khénifra' },
    summary: {
      fr: 'Suivi du cycle de vie des dossiers de prestations et de leurs délais de paiement, de l’initialisation à la signature finale.',
      en: 'Tracks service files and their payment deadlines across their whole life cycle, from creation to final signature.',
    },
    highlights: [
      {
        fr: 'Circuit digitalisé : direction concernée, Bureau d’Ordre, services intervenants, Direction Générale',
        en: 'Digital workflow: requesting department, mail office, contributing services, general management',
      },
      { fr: 'Workflow et suivi des statuts pour voir où en est chaque dossier', en: 'Workflow and status tracking to see where each file stands' },
    ],
    stack: ['NestJS', 'TypeORM', 'MySQL', 'Angular 17', 'Chart.js'],
    shots: [],
    repo: '',
    demo: '',
  },
  {
    id: 'factures-mi',
    name: { fr: 'Factures du Ministère de l’Intérieur', en: 'Ministry of the Interior invoices' },
    monogram: 'FM',
    context: { fr: 'SRM Béni Mellal-Khénifra', en: 'SRM Béni Mellal-Khénifra' },
    summary: {
      fr: 'Import et traitement automatisé des factures d’eau et d’électricité.',
      en: 'Automated import and processing of water and electricity invoices.',
    },
    highlights: [
      { fr: 'Intégration et contrôle des données issues des fichiers importés', en: 'Integration and validation of data from imported files' },
      { fr: 'Gestion des factures une fois intégrées', en: 'Management of invoices once imported' },
    ],
    /* À compléter : technologies utilisées. */
    stack: [],
    shots: [],
    repo: '',
    demo: '',
  },
];

export const experience: Experience[] = [
  {
    code: 'SRM-2026',
    current: true,
    org: 'SRM Béni Mellal-Khénifra',
    role: { fr: 'Ingénieure logicielle', en: 'Software Engineer' },
    period: { fr: 'Juil. 2026 – aujourd’hui', en: 'Jul 2026 – present' },
    place: { fr: 'Béni Mellal', en: 'Béni Mellal' },
    groups: [
      {
        title: { fr: 'Portail RH — digitalisation des demandes collaborateurs', en: 'HR portal — digital staff requests' },
        points: [
          {
            fr: 'Conception et développement d’un portail centralisant les demandes RH : congés, absences, attestations, demandes administratives',
            en: 'Designed and built a portal for all HR requests: leave, absences, certificates, administrative requests',
          },
          {
            fr: 'Digitalisation du traitement des demandes : suivi, validation et traçabilité',
            en: 'Digitised request handling: tracking, approval and traceability',
          },
        ],
      },
      {
        title: { fr: 'Gestion des délais de paiement', en: 'Payment-delay management' },
        points: [
          {
            fr: 'Conception d’une solution de suivi du cycle de vie des dossiers de prestations et de leurs délais de paiement',
            en: 'Designed a solution to track service files and their payment deadlines across their life cycle',
          },
          {
            fr: 'Digitalisation du circuit entre la direction concernée, le Bureau d’Ordre, les services intervenants et la Direction Générale, jusqu’à la signature finale',
            en: 'Digitised the workflow between the requesting department, the mail office, contributing services and general management, up to final signature',
          },
          {
            fr: 'Structuration du workflow et du suivi des statuts pour améliorer la traçabilité et la visibilité sur l’avancement',
            en: 'Structured the workflow and status tracking to improve traceability and visibility on progress',
          },
        ],
      },
      {
        title: { fr: 'Parc Auto — gestion du parc automobile', en: 'Parc Auto — vehicle fleet management' },
        points: [
          {
            fr: 'Conception et développement de l’application, de l’API Spring Boot à l’interface Angular',
            en: 'Designed and built the application, from the Spring Boot API to the Angular interface',
          },
          {
            fr: 'Circuit de demande, validation, attribution et contrôle des véhicules ; rédaction du guide d’utilisation',
            en: 'Request, approval, assignment and vehicle-check workflow; wrote the user guide',
          },
        ],
      },
      {
        title: { fr: 'Gestion des factures du Ministère de l’Intérieur', en: 'Ministry of the Interior invoice management' },
        points: [
          {
            fr: 'Import et traitement automatisé des factures d’eau et d’électricité',
            en: 'Automated import and processing of water and electricity invoices',
          },
          {
            fr: 'Intégration, contrôle et gestion des données issues des fichiers importés',
            en: 'Integration, validation and management of data from imported files',
          },
        ],
      },
    ],
    points: [],
  },
  {
    code: 'DHL-2025',
    current: false,
    org: 'DHL Express',
    role: { fr: 'Maghreb Ops Programs & NCG Coordinator', en: 'Maghreb Ops Programs & NCG Coordinator' },
    period: { fr: 'Janv. 2025 – juin 2026', en: 'Jan 2025 – Jun 2026' },
    place: { fr: 'Casablanca', en: 'Casablanca' },
    groups: [
      {
        title: { fr: 'Applications et systèmes opérationnels', en: 'Operational applications and systems' },
        points: [
          {
            fr: 'Gestion et support des applications et systèmes opérationnels de la région : fiabilité, performance et préparation des utilisateurs',
            en: 'Managed and supported operational applications and systems, ensuring reliability, performance and user readiness across the region',
          },
          {
            fr: 'Surveillance du fonctionnement des systèmes, détection des incidents et coordination de leur résolution pour limiter l’impact opérationnel',
            en: 'Monitored system functionality, identified issues and coordinated timely resolution to minimise operational impact',
          },
          {
            fr: 'Tests des nouvelles fonctionnalités, mises à jour et évolutions ; validation et retours structurés aux équipes de développement',
            en: 'Tested new features, system updates and enhancements; validated functionality and gave structured feedback to development teams',
          },
          {
            fr: 'Utilisatrice clé et référente des programmes opérationnels : dépannage, accompagnement et bonnes pratiques pour les utilisateurs',
            en: 'Key user and subject-matter expert for operations programs, supporting end users with troubleshooting, guidance and best practices',
          },
          {
            fr: 'Fiabilité des données, conformité des systèmes et bon usage des applications pour assurer la continuité de l’activité',
            en: 'Ensured data accuracy, system compliance and effective use of applications to support business continuity',
          },
        ],
      },
      {
        title: { fr: 'Automatisation et digitalisation', en: 'Automation and digitalisation' },
        points: [
          {
            fr: 'Développement et maintenance de macros Excel VBA automatisant les rapports opérationnels quotidiens : moins de travail manuel, données plus fiables',
            en: 'Developed and maintained Excel VBA macros to automate daily operational reports, reducing manual effort and improving data accuracy',
          },
          {
            fr: 'Participation à une solution automatisant le traitement et la transmission des données douanières vers le système BADR',
            en: 'Helped build a solution that automates processing and sending customs data to the BADR system',
          },
          {
            fr: 'Participation à un tableau de bord centralisant les indicateurs opérationnels',
            en: 'Helped build a dashboard that brings operational KPIs together',
          },
          {
            fr: 'Initiatives de digitalisation : repérage des processus manuels ou peu efficaces et proposition de solutions outillées',
            en: 'Drove digitalisation initiatives by identifying manual or inefficient processes and proposing system-based solutions',
          },
          {
            fr: 'Accompagnement des déploiements, de l’adoption par les utilisateurs et de la conduite du changement',
            en: 'Supported system rollouts, user adoption and change management through communication and hands-on assistance',
          },
        ],
      },
      {
        title: { fr: 'Coordination réseau (NCG) — Maghreb', en: 'Network coordination (NCG) — Maghreb' },
        points: [
          {
            fr: 'Point focal des communications du Network Control Group : diffusion rapide et exacte des informations réseau aux équipes du Maghreb',
            en: 'Focal point for Network Control Group communications, ensuring timely and accurate dissemination of network updates to Maghreb stakeholders',
          },
          {
            fr: 'Suivi des instructions réseau et des messages opérationnels, avec réponses et mises à jour de statut rapides',
            en: 'Monitored network instructions and operational messages, responding promptly with accurate information and status updates',
          },
          {
            fr: 'Participation aux points de coordination aérienne et réseau pour le Maroc, l’Algérie et la Tunisie, avec suivi des actions',
            en: 'Took part in all aviation and network coordination calls for Morocco, Algeria and Tunisia, following up on action items',
          },
          {
            fr: 'Coordination entre les équipes du Maghreb, les équipes régionales, l’IT et le réseau pour aligner les systèmes sur les besoins métier',
            en: 'Coordinated Maghreb stakeholders, regional teams, IT and network to align system capabilities with business requirements',
          },
        ],
      },
    ],
    points: [],
    tags: ['Excel VBA', 'Excel avancé', 'Power Query', 'BADR'],
  },
  {
    code: 'NTT-2024',
    current: false,
    org: 'NTT DATA Morocco',
    role: { fr: 'Data Scientist & ML Engineer — stage de fin d’études', en: 'Data Scientist & ML Engineer — final-year internship' },
    period: { fr: 'Mars 2024 – août 2024', en: 'Mar 2024 – Aug 2024' },
    place: { fr: 'À distance', en: 'Remote' },
    groups: [],
    points: [
      {
        fr: 'Algorithmes d’intelligence artificielle pour le traitement d’images satellitaires raster : détection et extraction automatique des formes géométriques',
        en: 'Artificial intelligence algorithms for raster satellite imagery: automatic detection and extraction of geometric shapes',
      },
      {
        fr: 'Caractérisation du contenu des zones analysées : occupation du sol, structures',
        en: 'Characterising the content of the analysed areas: land use, structures',
      },
    ],
    tags: ['Python', 'Traitement d’image', 'Machine learning'],
  },
  {
    code: 'NTT-2023',
    current: false,
    org: 'NTT DATA Morocco',
    role: { fr: 'Stage — data science', en: 'Internship — data science' },
    period: { fr: 'Juin 2023 – août 2023', en: 'Jun 2023 – Aug 2023' },
    place: { fr: 'À distance', en: 'Remote' },
    groups: [],
    points: [
      {
        fr: 'Exploration des données Airbnb pour anticiper où les nouveaux utilisateurs réservent leur premier séjour',
        en: 'Explored Airbnb data to predict where new users book their first stay',
      },
      {
        fr: 'Développement de modèles prédictifs par l’analyse de données et l’apprentissage automatique',
        en: 'Built predictive models using data analysis and machine learning',
      },
    ],
    tags: ['Data science', 'Machine learning'],
  },
  {
    code: 'EVO-2022',
    current: false,
    org: 'EvoLine S.A.R.L.',
    role: { fr: 'Stage d’application', en: 'Internship' },
    period: { fr: 'Juil. 2022 – août 2022', en: 'Jul 2022 – Aug 2022' },
    place: { fr: 'Tétouan', en: 'Tétouan' },
    groups: [],
    points: [
      {
        fr: 'Conception d’une application de gestion pour un centre d’appels',
        en: 'Designed a management application for a call centre',
      },
      {
        fr: 'Pour les superviseurs : gestion des données du personnel, pointage de la présence quotidienne et calcul du salaire mensuel',
        en: 'For supervisors: staff records, daily attendance tracking and monthly salary calculation',
      },
    ],
    tags: [],
  },
];

export const education: Education[] = [
  {
    code: 'ENSA-2019',
    degree: { fr: 'Diplôme d’ingénieur en génie informatique', en: 'Engineering degree in computer science' },
    school: 'École Nationale des Sciences Appliquées (ENSA)',
    period: '2019 – 2024',
    place: { fr: 'Tétouan, Maroc', en: 'Tétouan, Morocco' },
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: L;
  /* Lien vers le certificat (facultatif). */
  url: string;
}

export const certifications: Certification[] = [
  { name: 'Learning Kubernetes', issuer: 'LinkedIn Learning', date: { fr: 'Juil. 2024', en: 'Jul 2024' }, url: '' },
  { name: 'Docker for Data Scientists', issuer: 'LinkedIn Learning', date: { fr: 'Juin 2024', en: 'Jun 2024' }, url: '' },
  { name: 'Machine Learning with Python: Foundations', issuer: 'LinkedIn Learning', date: { fr: 'Juin 2024', en: 'Jun 2024' }, url: '' },
  { name: 'Deep Learning: Getting Started', issuer: 'LinkedIn Learning', date: { fr: 'Juin 2024', en: 'Jun 2024' }, url: '' },
  { name: 'Building and Deploying Deep Learning Applications with TensorFlow', issuer: 'LinkedIn Learning', date: { fr: 'Juin 2024', en: 'Jun 2024' }, url: '' },
  { name: 'Computer Vision', issuer: 'Kaggle', date: { fr: 'Avr. 2024', en: 'Apr 2024' }, url: '' },
  { name: 'Intro to Machine Learning', issuer: 'Kaggle', date: { fr: 'Avr. 2024', en: 'Apr 2024' }, url: '' },
  { name: 'SQL', issuer: 'HackerRank', date: { fr: 'Juin 2023', en: 'Jun 2023' }, url: '' },
  { name: 'Artificial Intelligence Analyst', issuer: 'IBM', date: { fr: 'Juin 2023', en: 'Jun 2023' }, url: '' },
];
