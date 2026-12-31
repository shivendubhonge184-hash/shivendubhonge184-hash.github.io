export const IDENTITY = {
  name: 'Shivendu Bhonge',
  handle: 'shivendubhonge184-hash',
  role: 'Software Developer | Cybersecurity Enthusiast',
  tagline:
    'I build, experiment and explore technology — from software engineering to cybersecurity.',
  email: 'shivendubhonge184@gmail.com',
  location: 'Pune, Maharashtra, India',
  education: {
    degree: 'B.Tech in Computer Science Engineering',
    specialization: 'Cyber Security and Forensics',
    college: 'MIT-ADT University, Pune',
  },
  links: {
    github: 'https://github.com/shivendubhonge184-hash',
    linkedin: 'https://www.linkedin.com/in/shivendu-b-373372382/',
    portfolio: 'https://shivendubhonge184-hash.github.io',
  },
} as const;

export type SkillCategory =
  | 'Programming'
  | 'Web'
  | 'Backend'
  | 'Database'
  | 'Tools'
  | 'Domains';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Web',
  'Backend',
  'Database',
  'Tools',
  'Domains',
];

export const SKILLS: SkillItem[] = [
  { name: 'Java', category: 'Programming', note: 'Object-oriented systems & backend development' },
  { name: 'Python', category: 'Programming', note: 'Scripting, ML experiments & voice automation' },
  { name: 'C', category: 'Programming', note: 'Low-level programming & memory fundamentals' },
  { name: 'C++', category: 'Programming', note: 'Data structures & algorithmic problem solving' },

  { name: 'HTML', category: 'Web', note: 'Semantic structure & accessible markup' },
  { name: 'CSS', category: 'Web', note: 'Responsive layouts & modern visual styling' },
  { name: 'JavaScript', category: 'Web', note: 'Interactive client-side application logic' },

  { name: 'Spring Boot', category: 'Backend', note: 'Java server-side services & APIs' },
  { name: 'JSP', category: 'Backend', note: 'JavaServer Pages for dynamic web views' },
  { name: 'JDBC', category: 'Backend', note: 'Direct relational database connectivity in Java' },

  { name: 'MySQL', category: 'Database', note: 'Relational schema design & SQL querying' },

  { name: 'Git', category: 'Tools', note: 'Version control & branching workflows' },
  { name: 'GitHub', category: 'Tools', note: 'Code hosting, collaboration & Pages deployment' },
  { name: 'Kali Linux', category: 'Tools', note: 'Security testing & forensics environment' },

  { name: 'Computer Networks', category: 'Domains', note: 'Protocols, packet flow & network architecture' },
  { name: 'Cybersecurity', category: 'Domains', note: 'Threat awareness, defense & forensics focus' },
  { name: 'Ethical Hacking', category: 'Domains', note: 'Authorized security assessment mindset' },
];

export type ProjectVisualId =
  | 'recruit-ready'
  | 'phishing-url'
  | 'jarvis-voice'
  | 'farmer-rental'
  | 'student-mental-health';

export interface ProjectItem {
  id: ProjectVisualId;
  code: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  techStack: string[] | null;
  githubUrl?: string;
  liveUrl?: string;
  statusNote: string;
  accentHue: 'emerald' | 'cyan' | 'amber' | 'teal' | 'sage';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'recruit-ready',
    code: 'PRJ-01',
    name: 'RecruitReady',
    category: 'Placement Preparation Platform',
    summary:
      'A placement preparation platform with coding assessments, technical MCQs, aptitude modules, and performance analytics.',
    description:
      'RecruitReady is designed to help students prepare systematically for technical campus placements. It brings together coding assessments, technical multiple-choice questions, aptitude practice, and structured progress analytics backed by Supabase.',
    highlights: [
      'Coding assessments and technical MCQ practice modules',
      'Aptitude preparation workflows for placement readiness',
      'Performance analytics to track strengths and gaps',
      'Backend integration powered by Supabase',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Supabase'],
    statusNote: 'Repository not yet published publicly',
    accentHue: 'emerald',
  },
  {
    id: 'phishing-url',
    code: 'PRJ-02',
    name: 'Phishing URL Detection',
    category: 'Cybersecurity & Machine Learning',
    summary:
      'A machine learning project using Python, Flask, and a Decision Tree classifier to identify suspicious phishing URLs.',
    description:
      'Combining cybersecurity curiosity with applied machine learning, this project classifies URLs to flag potential phishing threats. A Decision Tree classifier is served through a lightweight Python and Flask web interface for URL evaluation.',
    highlights: [
      'URL classification powered by a Decision Tree machine learning model',
      'Python-based feature processing and inference pipeline',
      'Flask web interface for submitting and inspecting URLs',
    ],
    techStack: ['Python', 'Flask', 'Decision Tree Classifier'],
    statusNote: 'Local ML & Flask security project',
    accentHue: 'amber',
  },
  {
    id: 'jarvis-voice',
    code: 'PRJ-03',
    name: 'Jarvis Voice Assistant',
    category: 'AI & Voice Automation',
    summary:
      'A Python-based voice assistant combining wake-word detection, Faster Whisper transcription, Ollama reasoning, and ElevenLabs speech.',
    description:
      'Jarvis Voice Assistant is an experimental Python voice pipeline built to explore hands-free human-computer interaction. It listens for a wake word, transcribes speech with Faster Whisper, generates responses via Ollama, and speaks back using ElevenLabs.',
    highlights: [
      'Hands-free activation via wake-word detection',
      'Speech-to-text transcription powered by Faster Whisper',
      'Local LLM response generation with Ollama',
      'Natural voice synthesis through ElevenLabs',
    ],
    techStack: ['Python', 'Wake-Word Detection', 'Faster Whisper', 'Ollama', 'ElevenLabs'],
    statusNote: 'Experimental local Python voice pipeline',
    accentHue: 'cyan',
  },
  {
    id: 'farmer-rental',
    code: 'PRJ-04',
    name: 'Farmer Tool Rental Platform',
    category: 'Agricultural Utility Platform',
    summary:
      'An agricultural equipment rental platform that helps farmers access and rent farming tools and machinery.',
    description:
      'Designed around practical rural accessibility, the Farmer Tool Rental Platform connects farmers with essential agricultural tools and machinery on a rental basis, lowering the barrier to modern equipment without requiring full ownership.',
    highlights: [
      'Focused on helping farmers discover and rent agricultural tools and machinery',
      'Designed for straightforward equipment access and rental coordination',
      'Built to solve a real-world agricultural accessibility challenge',
    ],
    techStack: null,
    statusNote: 'Project concept & implementation — repository private',
    accentHue: 'sage',
  },
  {
    id: 'student-mental-health',
    code: 'PRJ-05',
    name: 'Student Mental Health Support System',
    category: 'Student Well-Being Platform',
    summary:
      'A mental health support platform designed for students in higher education, focused on well-being and accessible support.',
    description:
      'Created with higher-education students in mind, the Student Mental Health Support System focuses on lowering friction around student well-being by offering an approachable, supportive digital space for accessing mental health resources.',
    highlights: [
      'Tailored specifically for students navigating higher education',
      'Centers on student well-being and approachable, accessible support',
      'Emphasizes calm, respectful, and user-friendly interaction',
    ],
    techStack: null,
    statusNote: 'Academic / independent build — repository private',
    accentHue: 'teal',
  },
];

export interface JourneyItem {
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  type: 'education' | 'milestone';
}

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    phase: 'EDUCATION',
    title: 'B.Tech in Computer Science Engineering',
    subtitle: 'MIT-ADT University, Pune · Specialization: Cyber Security and Forensics',
    description:
      'Pursuing undergraduate studies in Computer Science with a specialization in Cyber Security and Forensics — building a strong foundation in algorithms, computer networks, operating systems, and defensive/investigative security.',
    tags: ['MIT-ADT University', 'Cyber Security & Forensics', 'Computer Networks'],
    type: 'education',
  },
  {
    phase: 'PHASE 01',
    title: 'Core Programming & Problem Solving',
    subtitle: 'C, C++, Java & Python Foundations',
    description:
      'Started with foundational programming in C and C++ to understand memory and data structures, then expanded into Java and Python for object-oriented design, scripting, and rapid prototyping.',
    tags: ['C', 'C++', 'Java', 'Python'],
    type: 'milestone',
  },
  {
    phase: 'PHASE 02',
    title: 'Web, Backend & Database Engineering',
    subtitle: 'Full-Stack Fundamentals & Relational Systems',
    description:
      'Built dynamic web applications and database-backed systems using HTML, CSS, JavaScript, Java Spring Boot, JSP, JDBC, and MySQL — including IEEE academic work on a Placement Preparation Portal.',
    tags: ['Spring Boot', 'JSP & JDBC', 'MySQL', 'HTML/CSS/JS'],
    type: 'milestone',
  },
  {
    phase: 'PHASE 03',
    title: 'Applied Security, ML & AI Experiments',
    subtitle: 'Learning Through Practical Projects',
    description:
      'Exploring the intersection of software engineering, AI, and security through hands-on builds — from Phishing URL Detection and Jarvis Voice Assistant to RecruitReady and Kali Linux security labs.',
    tags: ['Kali Linux', 'Ethical Hacking', 'Flask & ML', 'React & Supabase'],
    type: 'milestone',
  },
];

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  license?: { spdx_id?: string } | null;
}

export interface GitHubProfileSummary {
  login: string;
  name: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

// Verified snapshot from https://api.github.com/users/shivendubhonge184-hash
export const VERIFIED_GITHUB_FALLBACK: {
  profile: GitHubProfileSummary;
  repos: GitHubRepoSummary[];
} = {
  profile: {
    login: 'shivendubhonge184-hash',
    name: 'Shivendu Bhonge',
    html_url: 'https://github.com/shivendubhonge184-hash',
    public_repos: 2,
    followers: 3,
    following: 2,
    created_at: '2026-01-11T12:51:29Z',
  },
  repos: [
    {
      name: 'Short-run',
      description:
        "In this I am going to perform my IEEE project . the project title is 'Placement Preparation Portal'.",
      html_url: 'https://github.com/shivendubhonge184-hash/Short-run',
      language: 'Java',
      stargazers_count: 2,
      forks_count: 0,
      updated_at: '2026-11-10T21:33:47Z',
      license: { spdx_id: 'EPL-2.0' },
    },
    {
      name: 'shivendubhonge184-hash.github.io',
      description: 'Personal portfolio — Software Developer & Cybersecurity',
      html_url: 'https://github.com/shivendubhonge184-hash/shivendubhonge184-hash.github.io',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-12-31T09:20:42Z',
      license: null,
    },
  ],
};
