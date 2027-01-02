import { IProject } from '@/types';
import type { CSSProperties } from 'react';

export const GENERAL_INFO = {
  // The address search engines should treat as the real one. Change it here when the domain changes.
  siteUrl: 'https://haseeb-ur-rehman-dev.vercel.app',
  // Day the content last changed, for the sitemap and the profile data.
  updated: '2027-01-02',
  name: 'Haseeb Ur Rehman',
  role: 'Full-Stack Developer',
  email: 'jhaseeb718@gmail.com',

  emailSubject: "Let's collaborate on a project",
  emailBody: 'Hi Haseeb, I am reaching out to you because...',

  oldPortfolio: 'https://haseebportfolio-ten.vercel.app/',
  upworkProfile: 'https://www.upwork.com/freelancers/~013e8017d65274c785?mp_source=share',
};

export const SOCIAL_LINKS = [
  { name: 'github', url: 'https://github.com/HaseeburRehma' },
  { name: 'linkedin', url: 'https://www.linkedin.com/in/haseeb-ur-rehman-3b8b771b7/' },

  { name: 'Old Version', url: GENERAL_INFO.oldPortfolio },
];

export const MY_STACK: Record<string, { name: string; icon?: string }[]> = {
  frontend: [
    { name: 'TypeScript', icon: '/logo/ts.png' },
    { name: 'JavaScript', icon: '/logo/js.png' },
    { name: 'React', icon: '/logo/react.png' },
    { name: 'Next.js', icon: '/logo/next.png' },
    { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    { name: 'GSAP', icon: '/logo/gsap.png' },
    { name: 'Motion', icon: '/logo/framer-motion.png' },
  ],
  mobile: [
    { name: 'React Native', icon: '/logo/react.png' },
    { name: 'Expo' },
  ],
  backend: [
    { name: 'Node.js', icon: '/logo/node.png' },
    { name: 'Express.js', icon: '/logo/express.png' },
    { name: 'PHP / Laravel' },
    { name: 'Python' },
  ],
  database: [
    { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
    { name: 'Supabase' },
    { name: 'MySQL', icon: '/logo/mysql.svg' },
    { name: 'MongoDB', icon: '/logo/mongodb.svg' },
  ],
  tools: [
    { name: 'Git', icon: '/logo/git.png' },
    { name: 'Docker', icon: '/logo/docker.svg' },
    { name: 'Playwright' },
    { name: 'Linux' },
  ],
};

export const PROJECTS: IProject[] = [
  {
    title: 'FixDone',
    slug: 'fixdone',
    tone: ['#185efe', '#fff'],
    line: 'Lead-to-job platform for a German bathroom renovator',
    category: 'Web platform',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI', 'Leaflet', 'Resend'],
    thumbnail: '/projects/v2/fixdone/thumb.webp',
    longThumbnail: '/projects/v2/fixdone/long.webp',
    frames: 3,
    images: ['/projects/v2/fixdone/1.webp', '/projects/v2/fixdone/2.webp', '/projects/v2/fixdone/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/fixdone-platform',
    liveUrl: 'https://fixdone-platform.vercel.app',
    year: 2026,
    description: `FixDone is a lead-to-job platform for a German bathroom-renovation business. A conversion-focused landing page collects consultation requests, and a dashboard turns them into jobs: an OpenAI step scores every incoming lead and returns a structured JSON decision (dispatch now, schedule or follow up), technicians are matched by skill, area and workload, and jobs are shown on a map.`,
    role: `Full-stack developer (freelance)<br/>
    - Built the Next.js App Router front end and the Supabase/PostgreSQL backend.<br/>
    - Added LLM lead scoring with structured output and a fallback when the model call fails.<br/>
    - Zod-validated lead webhook, role-based areas for admins and partners, transactional email with Resend.`,
  },
  {
    title: 'Energy Tools',
    slug: 'energy-tools',
    searchTitle: 'Energy Tools: free smart-meter, solar and battery calculators',
    tone: ['#8fc8fa', 'var(--ink)'],
    line: 'Three free browser tools built from my energy studies',
    category: 'Web app · open data',
    techStack: ['Next.js', 'React', 'TypeScript', 'Web Workers', 'Vitest', 'Vercel'],
    thumbnail: '/projects/v2/energy-tools/thumb.webp',
    longThumbnail: '/projects/v2/energy-tools/long.webp',
    frames: 3,
    images: ['/projects/v2/energy-tools/1.webp', '/projects/v2/energy-tools/2.webp', '/projects/v2/energy-tools/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/energy-tools',
    liveUrl: 'https://energy-tools-pied.vercel.app',
    year: 2026,
    description: `Energy Tools is a set of three free browser tools built from my three energy studies. <b>Household</b>: open a smart-meter export and see each day's expected use, its normal range and the unusual days, in kWh and money. <b>Solar + battery</b>: pick one of 352 Rawalpindi feeders or tap the outage hours, enter 12 bills and compare a UPS, solar and solar with a battery on cover, bill and payback, in English or Urdu. <b>Meter check</b>: find frozen readings, spikes and hours far from normal in hourly building data, each with a plain reason. Every calculation runs on the user's own device, so no file is uploaded.`,
    role: `Author<br/>
    - Turned the Python studies into TypeScript and checked with automated tests that the site gives the same numbers as each study.<br/>
    - Heavy calculations run in a Web Worker, so a 12 MB file of half a million readings loads in under 2 seconds without freezing the page.<br/>
    - Strict content security policy, no uploads or tracking, saved solar entries kept only in the browser, phone layout with a bottom tab bar.`,
  },
  {
    title: 'RLS Benchmark',
    slug: 'postgres-rls-benchmark',
    searchTitle: 'What does PostgreSQL row-level security cost? RLS benchmark',
    tone: ['#ea6836', 'var(--ink)'],
    line: 'What does row-level security cost in a multi-tenant app?',
    category: 'Open source research',
    techStack: ['PostgreSQL', 'pgbench', 'SQL', 'Python'],
    thumbnail: '/projects/v2/postgres-rls-benchmark/thumb.webp',
    longThumbnail: '/projects/v2/postgres-rls-benchmark/long.webp',
    frames: 2.87,
    images: ['/projects/v2/postgres-rls-benchmark/1.webp', '/projects/v2/postgres-rls-benchmark/2.webp', '/projects/v2/postgres-rls-benchmark/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/postgres-rls-benchmark',
    year: 2026,
    description: `PostgreSQL row-level security (RLS) costs almost nothing or makes a query more than 1,000 times slower, depending on how the policy is written. I compared 7 tenant-isolation setups on 2 million rows with pgbench and saved query plans. Every policy isolated tenants correctly, but the same query took <b>0.19 ms</b> with one policy and <b>225 ms</b> with another, and up to 9 s with a per-row function, because a membership subquery turns into a filter over every row instead of an index condition.`,
    role: `Author<br/>
    - Designed the synthetic schema (200 organisations, 2 million shifts) and the 7 policy variants.<br/>
    - Ran the benchmark, captured EXPLAIN plans and checked isolation for every variant.<br/>
    - Wrote the report with charts and practical rules for writing fast RLS policies.`,
    results: {
      title: 'The results',
      caption: 'Time to load one schedule page, 2 million rows',
      columns: ['Security policy', 'Policy alone', 'With an org_id filter'],
      rows: [
        ['No row-level security', '0.17 ms', '–'],
        ['org_id = current_setting(…)', '0.19 ms', '0.17 ms'],
        ['org_id = ANY (ARRAY(SELECT function()))', '5.45 ms', '0.24 ms'],
        ['org_id IN (SELECT function())', '181 ms', '0.22 ms'],
        ['org_id IN (SELECT … FROM memberships)', '225 ms', '0.18 ms'],
        ['The same, with (SELECT auth.uid())', '225 ms', '0.19 ms'],
        ['is_member(org_id), run for every row', '9.0 s', '0.71 ms'],
      ],
      lessons: [
        'Compare org_id with a session setting. It costs about the same as no security at all.',
        'Avoid a membership subquery in the policy. PostgreSQL then checks all 2 million rows instead of the 10,000 that belong to the tenant.',
        'Filter by org_id in your own query too. That brought every policy except the last one back to about 0.2 ms.',
        'Read query plans as the app role. Owners and superusers skip the policies, which hides the problem.',
      ],
      method: 'PostgreSQL 17.11 on an Apple M1 laptop, data in memory, one client, median of 3 runs.',
    },
  },
  {
    title: 'Dentovilla Center',
    slug: 'dentovilla',
    tone: ['#0b7d6c', '#fff'],
    line: 'Calm, editorial website for a dental clinic in Islamabad',
    category: 'Website',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lenis'],
    thumbnail: '/projects/v2/dentovilla/thumb.webp',
    longThumbnail: '/projects/v2/dentovilla/long.webp',
    frames: 3,
    images: ['/projects/v2/dentovilla/1.webp', '/projects/v2/dentovilla/2.webp', '/projects/v2/dentovilla/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/Dentovilla-Center',
    liveUrl: 'https://dentovilla-center.vercel.app',
    year: 2026,
    description: `Dentovilla Center is the website of a dental clinic in Islamabad, with a calm, editorial design: treatment pages, patient reviews, clinic details and one-tap WhatsApp booking.`,
    role: `Design-to-code and development<br/>
    - Built the responsive layout in Next.js and Tailwind CSS.<br/>
    - Scroll and reveal animations with Motion and Lenis, kept light on mobile.<br/>
    - Optimised images and fonts for fast loads.`,
  },
  {
    title: 'Research Bridge',
    slug: 'research-bridge',
    tone: ['#4b62f0', '#fff'],
    line: 'Marketing site for a research-support service',
    category: 'Website',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion'],
    thumbnail: '/projects/v2/research-bridge/thumb.webp',
    longThumbnail: '/projects/v2/research-bridge/long.webp',
    frames: 3,
    images: ['/projects/v2/research-bridge/1.webp', '/projects/v2/research-bridge/2.webp', '/projects/v2/research-bridge/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/research-bridge',
    liveUrl: 'https://research-bridge-gamma.vercel.app',
    year: 2026,
    description: `Research Bridge is the marketing site of a research-support service for MPhil and PhD students: services, a clear four-step process, testimonials and a contact flow.`,
    role: `Front-end developer<br/>
    - Built the site in Next.js 16 with Tailwind CSS and Motion.<br/>
    - Contact form through Web3Forms, so no server keys live in the browser.<br/>
    - Responsive, accessible components and smooth scrolling.`,
  },
  {
    title: 'Dev N Scale',
    slug: 'devnscale',
    tone: ['#c0cc2c', 'var(--ink)'],
    line: 'IT agency website, built pixel-accurate from Figma',
    category: 'Website',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Resend', 'Vitest'],
    thumbnail: '/projects/v2/devnscale/thumb.webp',
    longThumbnail: '/projects/v2/devnscale/long.webp',
    frames: 2,
    images: ['/projects/v2/devnscale/1.webp', '/projects/v2/devnscale/2.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/devnscale',
    liveUrl: 'https://www.devnscale.com',
    year: 2026,
    description: `Dev N Scale is an IT consulting and development agency. I built its website pixel-accurate from Figma: service panels, case studies, client logos and a project enquiry form.`,
    role: `Front-end developer<br/>
    - Turned the Figma design into Next.js 16 components with Tailwind CSS.<br/>
    - Animations with Motion and Lenis; enquiry emails sent through Resend.<br/>
    - Unit tests with Vitest for the form logic.`,
  },
  {
    title: 'Med Wear Fit',
    slug: 'medwearfit',
    tone: ['#ae1f2c', '#fff'],
    line: 'Medical-wear brand in Pakistan (built at ALEV Digital)',
    category: 'E-commerce & POS',
    techStack: ['Laravel', 'PHP', 'Shopify', 'Zapier'],
    thumbnail: '/projects/v2/medwearfit/thumb.webp',
    longThumbnail: '/projects/v2/medwearfit/long.webp',
    frames: 4,
    images: ['/projects/v2/medwearfit/1.webp', '/projects/v2/medwearfit/2.webp', '/projects/v2/medwearfit/3.webp', '/projects/v2/medwearfit/4.webp'],
    liveUrl: 'https://wearmedfit.com',
    year: 2025,
    description: `Med Wear Fit is a medical-wear brand in Pakistan. At ALEV Digital I developed and maintained the Laravel point-of-sale portal behind the store and connected it to WhatsApp, email, the Shopify web store and Google Sheets through Zapier. The screenshots show the public storefront.`,
    role: `Web developer<br/>
    - Developed and maintained the PHP/Laravel POS portal.<br/>
    - Built order and customer automations across WhatsApp, email, Shopify and Google Sheets.<br/>
    - Optimised the portal to a Google PageSpeed score of 98.`,
  },
  {
    title: 'VoiceAi Transcriber',
    slug: 'voiceai',
    tone: ['#22c55e', 'var(--ink)'],
    line: 'Speech-to-text tool built on OpenAI Whisper',
    category: 'AI tool',
    techStack: ['React', 'Node.js', 'TypeScript', 'OpenAI Whisper'],
    thumbnail: '/projects/v2/voiceai/thumb.webp',
    longThumbnail: '/projects/v2/voiceai/long.webp',
    frames: 1.64,
    images: ['/projects/v2/voiceai/1.webp', '/projects/v2/voiceai/2.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/VoiceAi',
    year: 2025,
    description: `VoiceAi Transcriber is a speech-to-text tool built on OpenAI Whisper: upload or record audio, follow progress live, and get a clean, searchable transcript.`,
    role: `Full-stack developer<br/>
    - Integrated Whisper for transcription.<br/>
    - Built the React/TypeScript front end with live progress updates.<br/>
    - Node.js backend for queuing jobs and storing transcripts.`,
  },
  {
    title: 'Peter Thomas Roth',
    slug: 'peter-thomas-roth',
    tone: ['#cf2f75', '#fff'],
    line: 'Storefront work for a US skincare brand (at ENCS Networks)',
    category: 'E-commerce',
    techStack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    thumbnail: '/projects/v2/peter-thomas-roth/thumb.webp',
    longThumbnail: '/projects/v2/peter-thomas-roth/long.webp',
    frames: 0.77,
    images: ['/projects/v2/peter-thomas-roth/1.webp'],
    liveUrl: 'https://www.peterthomasroth.com/',
    year: 2024,
    description: `Peter Thomas Roth is a US skincare brand. At ENCS Networks I worked on its Shopify storefront and built a product-knowledge chatbot that classifies customer questions against a structured product knowledge base.`,
    role: `Front-end developer<br/>
    - Shopify theme work in Liquid, JavaScript and CSS.<br/>
    - Performance and SEO improvements.<br/>
    - Built the product-knowledge chatbot.`,
  },
  {
    title: 'Gladiator Password Vault',
    slug: 'gladiator-password-vault',
    tone: ['#54b8fe', 'var(--ink)'],
    line: 'Password vault web app (built at ENCS Networks)',
    category: 'Security app',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    thumbnail: '/projects/v2/gladiator-password-vault/thumb.webp',
    longThumbnail: '/projects/v2/gladiator-password-vault/long.webp',
    frames: 0.72,
    images: ['/projects/v2/gladiator-password-vault/1.webp'],
    year: 2024,
    description: `Gladiator Password Vault is a web app for storing and organising sensitive logins, built at ENCS Networks.`,
    role: `Front-end developer<br/>
    - Built the vault UI in React, TypeScript and Vite.<br/>
    - Accessible components with Tailwind CSS and shadcn/ui.<br/>
    - Search, grouping and secure copy flows for credentials.`,
  },
  {
    title: 'Alkabir Developer',
    slug: 'alkabir-developer',
    tone: ['#54a486', 'var(--ink)'],
    line: 'Corporate website for a real-estate developer',
    category: 'Website',
    techStack: ['WordPress', 'PHP', 'Bootstrap', 'JavaScript'],
    thumbnail: '/projects/v2/alkabir-developer/thumb.webp',
    longThumbnail: '/projects/v2/alkabir-developer/long.webp',
    frames: 0.86,
    images: ['/projects/v2/alkabir-developer/1.webp', '/projects/v2/alkabir-developer/2.webp'],
    liveUrl: 'https://alkabirdeveloper.com/',
    year: 2024,
    description: `Alkabir Developer is a real-estate developer. I built its corporate website, which presents its housing projects and company profile.`,
    role: `WordPress developer<br/>
    - Custom layouts with PHP templates, HTML, CSS and Bootstrap.<br/>
    - Dynamic project sections managed from WordPress.<br/>
    - Cross-browser and responsive testing.`,
  },
  {
    title: '3D Model Simulation',
    slug: 'hand-tracking-opencv',
    tone: ['#ea722c', 'var(--ink)'],
    line: 'Unity 3D scene controlled by real-time hand gestures',
    category: 'Final-year project',
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'Unity', 'C#'],
    thumbnail: '/projects/v2/hand-tracking-opencv/thumb.webp',
    longThumbnail: '/projects/v2/hand-tracking-opencv/long.webp',
    frames: 2.52,
    images: ['/projects/v2/hand-tracking-opencv/1.webp', '/projects/v2/hand-tracking-opencv/2.webp', '/projects/v2/hand-tracking-opencv/3.webp'],
    sourceCode: 'https://github.com/HaseeburRehma/Hand-Tracking-using-openCV',
    year: 2023,
    description: `3D Model Simulation is my final-year project (graded A): a 3D scene in Unity controlled entirely by real-time hand gestures. A Python pipeline with OpenCV and MediaPipe detects the hand and streams commands into Unity.`,
    role: `Developer<br/>
    - Hand-landmark detection and gesture classification in Python.<br/>
    - Real-time streaming of gesture commands into Unity.<br/>
    - Unity scene, physics and lighting.`,
  },
];

// A project's own colours, for its card and its page.
export const toneOf = ({ tone: [colour, text] }: IProject) =>
  ({ '--tone': colour, '--on': text }) as CSSProperties;

export const MY_EXPERIENCE = [
  {
    title: 'WordPress & Front-End Developer',
    company: 'Digital To Design',
    duration: 'Feb 2026 - Present',
    note: 'Websites from Figma and React Native apps, for clients in Germany and Austria.',
  },
  {
    title: 'Web Developer',
    company: 'ALEV Digital',
    duration: 'Jan 2025 - Jan 2026',
    note: 'A phone system in the browser, and the point-of-sale portal of a medical-wear store.',
  },
  {
    title: 'Web Application Developer',
    company: 'ENCS Networks',
    duration: 'Mar 2024 - Dec 2024',
    note: 'A real-time asset system and a password vault. Promoted within three months.',
  },
];

// Shown as a chat on the home page and sent to search engines as FAQ data.
export const QUESTIONS = [
  {
    question: 'Who is Haseeb Ur Rehman?',
    answer: "I'm a full-stack developer in Islamabad, Pakistan. I build websites, web apps and mobile apps with Next.js, React Native, Node.js and PostgreSQL.",
  },
  {
    question: 'What can you build for me?',
    answer: 'A website, a web app, or an app for iPhone and Android. I do the database, API, screens, tests and store release.',
  },
  {
    question: 'Can you turn my Figma design into a website?',
    answer: 'Yes. I build Figma designs as responsive Next.js pages, phone layout first. Dev N Scale was built that way.',
  },
  {
    question: 'Can one app run on iPhone and Android?',
    answer: 'Yes. I write one React Native codebase and release it on the App Store and Google Play. Four of my apps are live on both.',
  },
  {
    question: 'Why is my PostgreSQL or Supabase app slow?',
    answer: 'It can be the security policy. In my benchmark on 2 million rows, the same query took 0.19 ms with one policy and 225 ms with another.',
  },
  {
    question: "How do you keep each customer's data separate?",
    answer: 'With row-level security in PostgreSQL. The database itself refuses rows that belong to another customer.',
  },
  {
    question: 'Will Google and AI search find my site?',
    answer: 'I make pages fast, clearly structured and readable without scripts, so they are easy to find and quote. Nobody can promise a rank.',
  },
  {
    question: 'What is your experience?',
    answer: 'Full-time work since March 2024, at ENCS Networks, ALEV Digital and now Digital To Design. I have a BSc in Computer Science from the Institute of Space Technology, Islamabad.',
  },
  {
    question: 'Do you work remotely?',
    answer: 'Yes. I live in Islamabad and work with clients in Germany, Austria and the United States.',
  },
  {
    question: 'Can I see your code?',
    answer: 'Yes. FixDone, Energy Tools and my row-level security benchmark are public on GitHub.',
  },
  {
    question: 'How do I hire you?',
    answer: 'Send a short message through the form, or email jhaseeb718@gmail.com. Tell me what it should do and by when.',
  },
];
