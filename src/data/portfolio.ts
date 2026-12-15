/**
 * Central Portfolio Configuration & Editable Content
 * --------------------------------------------------
 * Populated from Rishanthi S's resume.
 * Whenever you share live project URLs or want to update links,
 * simply edit `PROJECTS` or `SITE_CONFIG` below.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'UI/UX & Styling' | 'Backend & Data' | 'Tools & AI';
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Work Experience' | 'Internship' | 'Course';
  highlights: string[];
}

export interface EducationItem {
  period: string;
  qualification: string;
  institution: string;
  score: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Website' | 'AI & ML';
  description: string;
  technologies: string[];
  image?: string;
  imageAlt: string;
  domainLabel?: string;
  coverMotif?:
    | 'plywoods'
    | 'motors'
    | 'traders'
    | 'household'
    | 'jewel'
    | 'pizza'
    | 'travels'
    | 'gen-ai-mcq'
    | 'sign-language';
  /** Clicking or tapping the preview opens this live URL in a new tab */
  liveUrl: string;
  githubUrl: string;
  year: string;
}

export const SITE_CONFIG = {
  brandName: 'Rishanthi',
  fullName: 'Rishanthi S',
  role: 'UI/UX Designer & Frontend Developer',
  heroKicker: "HELLO, I'M RISHANTHI",
  heroHeadline: 'Designing ideas. Building experiences.',
  heroSubheadline:
    'B.Tech IT graduate & UI/UX Designer skilled in Next.js, Tailwind CSS, Figma, and AI-assisted development—crafting modern, responsive web experiences.',
  heroWatermark: 'RISHANTHI',
  resumeUrl: '/assets/aistudio/Rishanthi_Resume_present_1e4eabde.pdf',

  heroImages: {
    centerPortrait:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_10.35.29_AM_43bbb74a.png',
    centerPortraitAlt: 'Portrait of Rishanthi S',
    leftRevealPhoto:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_10.34.43_AM_bdbc3906.png',
    leftRevealAlt: 'Rishanthi S editorial portrait on the left',
    rightRevealPhoto:
      '/assets/aistudio/WhatsApp_Image_2026-12-15_at_10.35.41_AM_89a53659.png',
    rightRevealAlt: 'Rishanthi S full-length editorial portrait on the right',
  },

  contact: {
    headline: "Have an idea? Let's create it.",
    subcopy:
      'Open to UI/UX design roles, frontend development opportunities, and collaborative web projects.',
    email: 'rishanthisuresh2004@gmail.com',
    phone: '+91 80980 38878',
    phoneHref: 'tel:+918098038878',
    location: 'Namakkal, Tamil Nadu',
    githubUrl: 'https://github.com/rishanthi2004',
    githubHandle: 'github.com/rishanthi2004',
    linkedinUrl: 'https://www.linkedin.com/in/rishanthi',
  },
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/about#skills' },
  { label: 'Projects', href: '/project' },
  { label: 'Contact', href: '/contact' },
];

export const ABOUT_CONTENT = {
  sectionIndex: '01',
  sectionLabel: 'About',
  pullQuote:
    'Bridging thoughtful UI/UX design with responsive frontend engineering and AI-assisted development.',
  paragraphs: [
    'I am Rishanthi S, a motivated B.Tech Information Technology graduate (2022–2026) from Namakkal with hands-on experience in UI/UX design and practical knowledge across frontend and backend development.',
    'Currently working as a UI/UX Designer at Durozen Technologies Pvt. Ltd., I design clean web interfaces, collaborate closely with developers during implementation, and build responsive applications using Next.js, React.js, Tailwind CSS, and modern AI-assisted workflows.',
  ],
  principles: [
    {
      title: 'UI/UX & Visual Systems',
      detail:
        'Crafting clean layouts, user flows, and modern interface designs in Figma focused on clarity and ease of use.',
    },
    {
      title: 'Frontend & Responsive Web',
      detail:
        'Building fast, adaptive web applications with Next.js, React.js, JavaScript, HTML5, CSS3, and Tailwind CSS.',
    },
    {
      title: 'Data & AI-Assisted Workflows',
      detail:
        'Combining Java, MySQL, PostgreSQL, and AI-assisted development tools to turn ideas into working products quickly.',
    },
  ],
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Proficient' },
  ],
  hobbies: 'Cooking and drawing, which help me relax and express creativity.',
} as const;

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'durozen-uiux',
    role: 'UI/UX Designer',
    organization: 'Durozen Technologies Pvt. Ltd.',
    period: '3 Months – Present',
    type: 'Work Experience',
    highlights: [
      'Designing modern and user-friendly interfaces for web applications.',
      'Creating UI/UX designs and layouts, and collaborating with developers during implementation.',
      'Working with frontend technologies and AI-assisted tools to support application development.',
    ],
  },
  {
    id: 'placmid-intern',
    role: 'Web Developer Intern',
    organization: 'Placmid',
    period: 'October 2024',
    type: 'Internship',
    highlights: [
      'Completed a Web Development internship gaining hands-on experience in designing and developing responsive websites.',
    ],
  },
  {
    id: 'wspl-intern',
    role: 'Frontend Developer Intern',
    organization: 'WSPL Hosting Solution Pvt. Ltd.',
    period: 'July 2024',
    type: 'Internship',
    highlights: [
      'Completed a Frontend Web Development internship focused on responsive layouts and modern interface implementation.',
    ],
  },
  {
    id: 'tech-vadhu-hr',
    role: 'HR Course',
    organization: 'Tech Vadhu',
    period: '2 Months – Completed',
    type: 'Course',
    highlights: [
      'Completed a two-month professional HR training course covering foundational people and workplace practices.',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: '2022 – 2026',
    qualification: 'Bachelor of Technology in Information Technology',
    institution: 'B.Tech IT',
    score: 'CGPA: 7.5',
  },
  {
    period: '2021 – 2022',
    qualification: 'Higher Secondary Certificate (HSC)',
    institution: 'Little Angels Higher Secondary School, Namakkal',
    score: '79%',
  },
  {
    period: '2020 – 2021',
    qualification: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Little Angels Matric School, Namakkal',
    score: '59%',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    summary: 'Semantic document structure and accessible web foundations.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'UI/UX & Styling',
    summary: 'Modern layouts with Grid, Flexbox, custom properties, and motion.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    summary: 'Interactive logic, asynchronous flows, and clean ES6+ patterns.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    summary: 'Reusable UI components, hooks, and predictable state design.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    summary: 'App Router architecture, SEO metadata, and fast page delivery.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'UI/UX & Styling',
    summary: 'Consistent design tokens and refined utility-first interfaces.',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    category: 'UI/UX & Styling',
    summary: 'Fluid breakpoints and touch-friendly ergonomics on every screen.',
  },
  {
    id: 'figma',
    name: 'Figma & UI/UX Design',
    category: 'UI/UX & Styling',
    summary: 'Wireframing, prototyping, and user-centered web interface systems.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend & Data',
    summary: 'Object-oriented programming and foundational backend development.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Backend & Data',
    summary: 'Relational schema design, normalized tables, and structured queries.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Backend & Data',
    summary: 'Relational database modeling and scalable backend data storage.',
  },
  {
    id: 'ai-assisted',
    name: 'AI-Assisted Dev',
    category: 'Tools & AI',
    summary: 'Building and iterating modern web applications with AI tools.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools & AI',
    summary: 'Clean branching workflows, commit hygiene, and version control.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools & AI',
    summary: 'Repository collaboration, code reviews, and project hosting.',
  },
  {
    id: 'vscode',
    name: 'VS Code & Antigravity',
    category: 'Tools & AI',
    summary: 'Streamlined coding environment and modern AI development tooling.',
  },
];

/**
 * Editable Projects List
 * ----------------------
 * Includes your web showcase projects and the AI projects from your resume.
 * Whenever you send your completed live project links, update `liveUrl` and
 * `githubUrl` here—tapping or clicking any project preview opens `liveUrl`
 * directly in a new tab.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'durozen-billing',
    index: '01',
    title: 'DUROZEN BILLING',
    subtitle: 'Business Billing & Invoicing Web App',
    category: 'Website',
    description:
      'A clean billing and invoicing web application engineered for fast invoice generation, item tracking, and clear business reporting inside an uncluttered modern interface.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Responsive Web Design'],
    image: '/src/assets/images/project_durozen_workpulse_1796640789065.jpg',
    imageAlt: 'Durozen Billing web application interface preview',
    domainLabel: 'durozenbilling.vercel.app',
    liveUrl: 'https://durozenbilling.vercel.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'namma-ooru-suvai',
    index: '02',
    title: 'NAMMA OORU SUVAI',
    subtitle: 'South Indian Food Ordering Website',
    category: 'Website',
    description:
      'An inviting culinary storefront celebrating authentic South Indian flavours, featuring curated menu browsing, instant cart customization, and a warm mobile-first checkout flow.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    image: '/src/assets/images/project_namma_ooru_suvai_1796640789745.jpg',
    imageAlt: 'Namma Ooru Suvai South Indian food ordering spread with golden dosa and filter coffee',
    domainLabel: 'nammaoorusuvai-3rjl.vercel.app',
    liveUrl: 'https://nammaoorusuvai-3rjl.vercel.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'construction-web',
    index: '03',
    title: 'CONSTRUCTION & INFRASTRUCTURE',
    subtitle: 'Architecture & Construction Company Website',
    category: 'Website',
    description:
      'A modern construction and civil engineering showcase highlighting residential and commercial builds, structured service offerings, and direct client consultation inquiries.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Responsive Web Design'],
    image: '/src/assets/images/project_msp_properties_1796640789290.jpg',
    imageAlt: 'Contemporary architecture and construction showcase',
    domainLabel: 'construction-xi-wine.vercel.app',
    liveUrl: 'https://construction-xi-wine.vercel.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'sri-ganesh-plywoods',
    index: '04',
    title: 'SRI GANESH PLYWOODS',
    subtitle: 'Plywood, Laminates & Hardware Storefront',
    category: 'Website',
    description:
      'A live business website crafted for Sri Ganesh Plywoods showcasing interior plywood collections, architectural laminates, and direct showroom inquiries.',
    technologies: ['Next.js', 'Tailwind CSS', 'UI/UX Design', 'Responsive Web Design'],
    coverMotif: 'plywoods',
    imageAlt: 'Sri Ganesh Plywoods website showcase',
    domainLabel: 'sriganeshplywoods.in',
    liveUrl: 'https://www.sriganeshplywoods.in/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'mmr-motors-uk',
    index: '05',
    title: 'MMR MOTORS UK',
    subtitle: 'Automotive Dealership & Services Website',
    category: 'Website',
    description:
      'An international automotive web presence built for MMR Motors UK, designed with clean vehicle browsing, service highlights, and responsive customer booking paths.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Figma'],
    coverMotif: 'motors',
    imageAlt: 'MMR Motors UK automotive website showcase',
    domainLabel: 'mmrmotors.uk',
    liveUrl: 'https://www.mmrmotors.uk/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'sri-krishna-traders',
    index: '06',
    title: 'SRI KRISHNA TRADERS',
    subtitle: 'Commercial Trading & Supply Website',
    category: 'Website',
    description:
      'A structured B2B and retail web platform for Sri Krishna Traders presenting product catalogues, company credibility, and fast customer contact channels.',
    technologies: ['Next.js', 'Tailwind CSS', 'JavaScript', 'Responsive Web Design'],
    coverMotif: 'traders',
    imageAlt: 'Sri Krishna Traders business website showcase',
    domainLabel: 'srikrishnatraders.com',
    liveUrl: 'https://www.srikrishnatraders.com/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'risharaa-household',
    index: '07',
    title: 'RISHARAA HOUSEHOLD',
    subtitle: 'Home Essentials & Lifestyle E-Commerce',
    category: 'Website',
    description:
      'A refined household essentials storefront organized for effortless product discovery, clear category navigation, and smooth shopping across mobile and desktop screens.',
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'UI/UX Design'],
    coverMotif: 'household',
    imageAlt: 'Risharaa Household storefront website showcase',
    domainLabel: 'risharaahousehold-pjdf.vercel.app',
    liveUrl: 'https://risharaahousehold-pjdf.vercel.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'jewel-house',
    index: '08',
    title: 'JEWEL HOUSE',
    subtitle: 'Fine Jewellery Showcase & Boutique Web',
    category: 'Website',
    description:
      'An elegant digital jewellery boutique highlighting curated collections with generous editorial framing, smooth browsing interactions, and luxury typography.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    coverMotif: 'jewel',
    imageAlt: 'Jewel House boutique website showcase',
    domainLabel: 'jewelhouseee.netlify.app',
    liveUrl: 'https://jewelhouseee.netlify.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2025',
  },
  {
    id: 'forno-pizza-cart',
    index: '09',
    title: 'FORNO PIZZA CART',
    subtitle: 'Artisanal Pizza & Online Cart Experience',
    category: 'Website',
    description:
      'A lively online food ordering experience built for an artisanal pizza brand with interactive menu selection, live cart totals, and mobile-friendly ordering.',
    technologies: ['React.js', 'Tailwind CSS', 'UI/UX Design', 'AI-Assisted Dev'],
    coverMotif: 'pizza',
    imageAlt: 'Forno Pizza Cart online ordering website showcase',
    domainLabel: 'forno-pizza-cart.lovable.app',
    liveUrl: 'https://forno-pizza-cart.lovable.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'travels-tours',
    index: '10',
    title: 'TRAVELS & TOURS',
    subtitle: 'Travel Booking & Destination Website',
    category: 'Website',
    description:
      'A responsive travel and tour booking platform showcasing curated destinations, trip itineraries, and quick inquiry actions for smooth holiday planning.',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Responsive Web Design'],
    coverMotif: 'travels',
    imageAlt: 'Travels and Tours booking website showcase',
    domainLabel: 'travels-zeta-ochre.vercel.app',
    liveUrl: 'https://travels-zeta-ochre.vercel.app/',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2026',
  },
  {
    id: 'personalized-mcq-gen-ai',
    index: '11',
    title: 'PERSONALIZED MCQ GENERATOR',
    subtitle: 'Generative AI & RAG Learning System',
    category: 'AI & ML',
    description:
      "Developed a personalized multiple-choice question generator using Generative AI and Retrieval-Augmented Generation (RAG) that adapts quiz difficulty to the learner's level with accurate, context-aware questions.",
    technologies: ['Generative AI', 'RAG', 'Next.js', 'Tailwind CSS', 'Adaptive Learning'],
    coverMotif: 'gen-ai-mcq',
    imageAlt: 'Personalized MCQ Generator using Generative AI and RAG interface visual',
    domainLabel: 'github.com/rishanthi2004',
    liveUrl: 'https://github.com/rishanthi2004',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2025',
  },
  {
    id: 'sign-language-recognition',
    index: '12',
    title: 'SIGN-LANGUAGE RECOGNITION',
    subtitle: 'AI Language Classification System',
    category: 'AI & ML',
    description:
      'Designed an AI-based language recognition system to identify spoken or written language from input data using machine learning algorithms and structured text and audio preprocessing pipelines.',
    technologies: ['Machine Learning', 'AI Classification', 'Text & Audio Preprocessing', 'Python'],
    coverMotif: 'sign-language',
    imageAlt: 'Sign-Language Recognition AI classification system visual',
    domainLabel: 'github.com/rishanthi2004',
    liveUrl: 'https://github.com/rishanthi2004',
    githubUrl: 'https://github.com/rishanthi2004',
    year: '2025',
  },
];
