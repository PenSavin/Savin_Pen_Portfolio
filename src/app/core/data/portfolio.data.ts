import {
  CareerGoalItem,
  ProjectItem,
  SkillGroup,
} from '../models/portfolio.models';

export const PERSONAL_PROFILE = {
  name: 'Pen Savin',
  initials: 'PS',
  portraitPath: 'assets/images/profile.webp',
  portraitAlt: 'Pen Savin - Full Stack Developer',
  cvPath: 'assets/cv/Pen_Savin_CV.pdf',
  cvFileName: 'Pen_Savin_Full_Stack_Developer_CV.pdf',
  // Public contact email; LinkedIn remains a placeholder until its URL is confirmed.
  emailPlaceholder: 'Savinpen65@gmail.com',
  isEmailPlaceholder: false,
  githubUrl: 'https://github.com/PenSavin',
  linkedinUrl: 'https://www.linkedin.com/in/savin-pen-6807b536a',
  isLinkedinPlaceholder: false,
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Frontend', km: 'ផ្នែកខាងមុខ (Frontend)' },
    subtitle: {
      en: 'Modern interfaces, component architecture, and responsive styling',
      km: 'ការរចនាផ្ទាំងប្រើប្រាស់ទំនើប រចនាសម្ព័ន្ធ Component និងការឆ្លើយតបគ្រប់អេក្រង់',
    },
    items: [
      { id: 'html5', name: 'HTML5', iconKey: 'html5', accent: 'amber' },
      { id: 'css3', name: 'CSS3', iconKey: 'css3', accent: 'blue' },
      { id: 'javascript', name: 'JavaScript', iconKey: 'javascript', accent: 'amber' },
      { id: 'typescript', name: 'TypeScript', iconKey: 'typescript', accent: 'blue' },
      { id: 'angular', name: 'Angular', iconKey: 'angular', accent: 'violet' },
      { id: 'tailwind', name: 'Tailwind CSS', iconKey: 'tailwind', accent: 'cyan' },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend', km: 'ផ្នែកខាងក្រោយ (Backend)' },
    subtitle: {
      en: 'Server-side APIs, business logic, and web service architecture',
      km: 'ការអភិវឌ្ឍ API ខាងម៉ាស៊ីនមេ តក្កវិជ្ជាអាជីវកម្ម និងសេវាកម្មគេហទំព័រ',
    },
    items: [
      { id: 'nodejs', name: 'Node.js', iconKey: 'nodejs', accent: 'emerald' },
      { id: 'express', name: 'Express.js', iconKey: 'express', accent: 'blue' },
      { id: 'fastapi', name: 'FastAPI', iconKey: 'fastapi', accent: 'emerald' },
      { id: 'dotnet', name: 'C# / .NET Fundamentals', iconKey: 'dotnet', accent: 'violet' },
    ],
  },
  {
    id: 'database',
    title: { en: 'Database', km: 'មូលដ្ឋានទិន្នន័យ (Database)' },
    subtitle: {
      en: 'Relational modeling, structured schemas, and persistent storage',
      km: 'ការរចនាតារាងទិន្នន័យ ទំនាក់ទំនង និងការគ្រប់គ្រងទិន្នន័យប្រកបដោយប្រសិទ្ធភាព',
    },
    items: [
      { id: 'mysql', name: 'MySQL', iconKey: 'mysql', accent: 'blue' },
      { id: 'sqlite', name: 'SQLite', iconKey: 'sqlite', accent: 'cyan' },
      { id: 'sql', name: 'SQL', iconKey: 'sql', accent: 'amber' },
      { id: 'sql-server', name: 'SQL Server', iconKey: 'sql-server', accent: 'blue' },
      { id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb', accent: 'emerald' },
      { id: 'db-design', name: 'Database Design', iconKey: 'db-design', accent: 'violet' },
    ],
  },
  {
    id: 'tools',
    title: { en: 'Tools & Integration', km: 'ឧបករណ៍ និងការតភ្ជាប់ (Tools)' },
    subtitle: {
      en: 'Version control, API verification, authentication, and AI workflows',
      km: 'ការគ្រប់គ្រងកូដ ការសាកល្បង API សុវត្ថិភាព និងការភ្ជាប់បច្ចេកវិទ្យា AI',
    },
    items: [
      { id: 'git', name: 'Git', iconKey: 'git', accent: 'amber' },
      { id: 'github', name: 'GitHub', iconKey: 'github', accent: 'blue' },
      { id: 'vscode', name: 'VS Code', iconKey: 'vscode', accent: 'blue' },
      { id: 'postman', name: 'Postman', iconKey: 'postman', accent: 'amber' },
      { id: 'rest-api', name: 'REST API', iconKey: 'rest-api', accent: 'cyan' },
      { id: 'jwt', name: 'JWT Authentication', iconKey: 'jwt', accent: 'violet' },
      { id: 'ai-api', name: 'AI API Integration', iconKey: 'ai-api', accent: 'violet' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-dubber',
    number: '01',
    title: { en: 'AI DUBBER', km: 'AI DUBBER — កម្មវិធីបកប្រែ និងបញ្ចូលសំឡេង AI' },
    category: { en: 'AI-Powered Application', km: 'កម្មវិធីបច្ចេកវិទ្យា AI' },
    filters: ['all', 'ai', 'fullstack', 'frontend', 'backend'],
    isFlagship: true,
    status: 'completed',
    statusLabel: { en: 'Flagship Project', km: 'គម្រោងស្នូលចម្បង' },
    summary: {
      en: 'An AI-powered movie translation and dubbing application designed to transcribe movie dialogue, translate subtitles into Khmer, generate AI voices, and export dubbed videos.',
      km: 'កម្មវិធីបកប្រែ និងបញ្ចូលសំឡេងភាពយន្តដោយប្រើ AI ដែលបំប្លែងសំឡេងជាអក្សរ បកប្រែជាភាសាខ្មែរ បង្កើតសំឡេង AI និងនាំចេញជាវីដេអូពេញលេញ។',
    },
    description: {
      en: 'Built to solve the time-consuming workflow of localizing foreign-language video dialogue into Khmer. AI DUBBER orchestrates speech-to-text transcription, subtitle translation, AI voice synthesis, and synchronized audio-video rendering into a cohesive pipeline.',
      km: 'បង្កើតឡើងដើម្បីជួយសម្រួលដល់ការបកប្រែ និងបញ្ចូលសំឡេងវីដេអូមកជាភាសាខ្មែរ។ AI DUBBER រួមបញ្ចូលការបំប្លែងសំឡេងជាអក្សរ ការបកប្រែចំណងជើងរង ការបង្កើតសំឡេង AI និងការផ្គុំវីដេអូចេញជាលទ្ធផលតែមួយ។',
    },
    architectureNote: {
      en: 'Combines an Angular frontend experience with FastAPI services integrating Speech-to-Text, AI translation APIs, Text-to-Speech synthesis, and media processing.',
      km: 'ផ្សំរវាង Angular ផ្នែកខាងមុខ និង FastAPI ផ្នែកខាងក្រោយ ដើម្បីភ្ជាប់ Speech-to-Text, AI APIs, Text-to-Speech និងដំណើរការកាត់តវីដេអូ។',
    },
    image: 'assets/images/projects/ai-dubber.svg',
    imageAlt: {
      en: 'AI DUBBER application workflow interface preview',
      km: 'រូបភាពបង្ហាញផ្ទាំងដំណើរការរបស់កម្មវិធី AI DUBBER',
    },
    technologies: [
      'FastAPI',
      'Angular',
      'AI APIs',
      'Speech-to-Text',
      'Text-to-Speech',
    ],
    features: {
      en: [
        'Video transcription',
        'Khmer subtitle translation',
        'AI voice generation',
        'Video processing',
        'Export dubbed movies',
      ],
      km: [
        'ការបំប្លែងសំឡេងក្នុងវីដេអូទៅជាអក្សរ',
        'ការបកប្រែចំណងជើងរងជាភាសាខ្មែរ',
        'ការបង្កើតសំឡេងនិយាយដោយ AI',
        'ការដំណើរការ និងកាត់តសំឡេងវីដេអូ',
        'ការនាំចេញវីដេអូដែលបានបញ្ចូលសំឡេងរួច',
      ],
    },
    githubUrl: 'https://github.com/PenSavin/AI_DUBBER',
    liveDemoNote: {
      en: 'Local desktop / service workflow — source available on GitHub',
      km: 'ដំណើរការលើម៉ាស៊ីនផ្ទាល់ — មានកូដនៅលើ GitHub',
    },
  },
  {
    id: 'cinema',
    number: '02',
    title: { en: 'CINEMA', km: 'CINEMA — ប្រព័ន្ធគេហទំព័ររោងភាពយន្ត' },
    category: { en: 'Full Stack Web Application', km: 'កម្មវិធីគេហទំព័រ Full Stack' },
    filters: ['all', 'fullstack', 'frontend', 'backend'],
    status: 'in-development',
    statusLabel: { en: 'In Redevelopment', km: 'កំពុងអភិវឌ្ឍបន្ថែម' },
    summary: {
      en: 'A cinema-related web application. The project is being redeveloped with an Express.js backend and MySQL database while retaining the existing frontend.',
      km: 'កម្មវិធីគេហទំព័រសម្រាប់រោងភាពយន្ត ដែលកំពុងត្រូវបានអភិវឌ្ឍផ្នែកខាងក្រោយឡើងវិញដោយប្រើ Express.js និង MySQL ខណៈរក្សាទុកផ្ទាំង Frontend ដើម។',
    },
    description: {
      en: 'CINEMA preserves the existing Angular user interface for browsing movies, showtimes, and offers while migrating its data and authentication layer to a structured Express.js REST API backed by MySQL.',
      km: 'CINEMA រក្សាទុកផ្ទាំង Angular ដែលមានស្រាប់សម្រាប់ការបង្ហាញភាពយន្ត ម៉ោងបញ្ចាំង និងប្រូម៉ូសិន ខណៈកំពុងផ្លាស់ប្តូរ និងសាងសង់ផ្នែក Backend API ដោយប្រើ Express.js និងមូលដ្ឋានទិន្នន័យ MySQL។',
    },
    architectureNote: {
      en: 'Angular frontend retained; backend API routes, relational MySQL schema, and JWT authentication flow are actively under development.',
      km: 'ផ្ទាំង Angular ត្រូវបានរក្សាទុក ចំណែកឯ Express.js REST API, MySQL និង JWT Authentication កំពុងស្ថិតក្នុងដំណាក់កាលអភិវឌ្ឍ។',
    },
    image: 'assets/images/projects/cinema.svg',
    imageAlt: {
      en: 'CINEMA full stack redevelopment interface preview',
      km: 'រូបភាពបង្ហាញផ្ទាំងកម្មវិធី CINEMA និងផ្នែក Backend ដែលកំពុងអភិវឌ្ឍ',
    },
    technologies: ['Angular', 'Node.js', 'Express.js', 'MySQL', 'JWT Authentication'],
    features: {
      en: [
        'Retained Angular cinema frontend interface',
        'Relational MySQL database schema design',
      ],
      km: [
        'រក្សាទុកផ្ទាំងប្រើប្រាស់ Angular ដែលមានស្រាប់',
        'ការរចនារចនាសម្ព័ន្ធមូលដ្ឋានទិន្នន័យ MySQL',
      ],
    },
    inDevelopmentFeatures: {
      en: [
        'Full frontend/backend API integration (under development)',
        'Express.js REST API endpoints (under development)',
        'MySQL database management workflows (under development)',
        'JWT user & admin authentication (under development)',
      ],
      km: [
        'ការតភ្ជាប់ Frontend និង Backend ពេញលេញ (កំពុងអភិវឌ្ឍ)',
        'ការបង្កើត Express.js REST API (កំពុងអភិវឌ្ឍ)',
        'ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ MySQL (កំពុងអភិវឌ្ឍ)',
        'ប្រព័ន្ធផ្ទៀងផ្ទាត់អត្តសញ្ញាណ JWT (កំពុងអភិវឌ្ឍ)',
      ],
    },
    githubUrl: 'https://github.com/PenSavin/CINEMA',
    liveDemoNote: {
      en: 'Backend redevelopment in progress — source available on GitHub',
      km: 'កំពុងអភិវឌ្ឍផ្នែក Backend — មានកូដនៅលើ GitHub',
    },
  },
  {
    id: 'employee-rotation',
    number: '03',
    title: {
      en: 'EMPLOYEE ROTATION SYSTEM',
      km: 'ប្រព័ន្ធប្តូរវេនការងារបុគ្គលិក (Employee Rotation System)',
    },
    category: { en: 'Business Management System', km: 'ប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម' },
    filters: ['all', 'fullstack', 'frontend', 'backend'],
    status: 'completed',
    statusLabel: { en: 'Full Stack System', km: 'ប្រព័ន្ធ Full Stack' },
    summary: {
      en: 'A web application for managing daily employee responsibilities and rotating work schedules with QR code access.',
      km: 'កម្មវិធីគេហទំព័រសម្រាប់គ្រប់គ្រងភារកិច្ចប្រចាំថ្ងៃរបស់បុគ្គលិក និងការប្តូរវេនការងារជាមួយការស្កេន QR Code។',
    },
    description: {
      en: 'Designed to help teams organize daily task assignments fairly and transparently. Administrators can manage staff records and daily schedules while employees can check their assigned roles quickly via QR code access.',
      km: 'រចនាឡើងដើម្បីជួយក្រុមការងាររៀបចំភារកិច្ចប្រចាំថ្ងៃប្រកបដោយតម្លាភាព និងងាយស្រួល។ អ្នកគ្រប់គ្រងអាចកំណត់តារាងវេនបុគ្គលិក ខណៈបុគ្គលិកអាចមើលភារកិច្ចប្រចាំថ្ងៃតាមរយៈ QR Code។',
    },
    architectureNote: {
      en: 'Angular frontend connected to an Express.js REST API and MySQL database for staff profiles, role rotation, and QR schedule lookup.',
      km: 'Angular តភ្ជាប់ជាមួយ Express.js REST API និង MySQL សម្រាប់គ្រប់គ្រងបុគ្គលិក ការប្តូរវេន និងតារាង QR Code។',
    },
    image: 'assets/images/projects/employee-rotation.svg',
    imageAlt: {
      en: 'Employee Rotation System schedule and QR access preview',
      km: 'រូបភាពបង្ហាញប្រព័ន្ធប្តូរវេនការងារបុគ្គលិក និង QR Code',
    },
    technologies: ['Angular', 'Express.js', 'MySQL'],
    features: {
      en: [
        'Employee rotation',
        'Daily schedules',
        'QR code integration',
        'Staff management',
      ],
      km: [
        'ការប្តូរវេនការងារបុគ្គលិក',
        'តារាងកាលវិភាគប្រចាំថ្ងៃ',
        'ការភ្ជាប់ប្រើប្រាស់ QR Code',
        'ការគ្រប់គ្រងទិន្នន័យបុគ្គលិក',
      ],
    },
    githubNote: {
      en: 'Private / Local academic & business build',
      km: 'គម្រោងផ្ទាល់ខ្លួន / មិនទាន់បើកជាសាធារណៈ',
    },
    liveDemoNote: {
      en: 'Built for local environment demonstration',
      km: 'រៀបចំសម្រាប់ដំណើរការសាកល្បងក្នុងប្រព័ន្ធផ្ទាល់',
    },
  },
];

export const CAREER_GOALS: CareerGoalItem[] = [
  {
    id: 'fullstack',
    iconKey: 'fullstack',
    title: { en: 'Full Stack Development', km: 'ការអភិវឌ្ឍ Full Stack' },
    description: {
      en: 'Building cohesive applications across Angular interfaces, Node.js/Express or FastAPI services, and relational databases.',
      km: 'ការបង្កើតកម្មវិធីពេញលេញពីផ្នែកខាងមុខ Angular ដល់សេវាកម្ម Express/FastAPI និងមូលដ្ឋានទិន្នន័យ។',
    },
  },
  {
    id: 'engineering',
    iconKey: 'engineering',
    title: { en: 'Software Engineering', km: 'វិស្វកម្មសូហ្វវែរ' },
    description: {
      en: 'Writing clean, maintainable TypeScript and C# code with clear architecture, validation, and reliability.',
      km: 'ការសរសេរកូដ TypeScript និង C# ដែលស្អាត ងាយថែទាំ និងមានរចនាសម្ព័ន្ធត្រឹមត្រូវ។',
    },
  },
  {
    id: 'ai',
    iconKey: 'ai',
    title: { en: 'AI Application Development', km: 'ការអភិវឌ្ឍកម្មវិធី AI' },
    description: {
      en: 'Integrating speech, translation, and generative AI APIs into practical user workflows like Khmer localization.',
      km: 'ការភ្ជាប់ AI APIs សម្រាប់សំឡេង និងការបកប្រែ ទៅក្នុងកម្មវិធីប្រើប្រាស់ជាក់ស្តែង។',
    },
  },
  {
    id: 'business',
    iconKey: 'business',
    title: { en: 'Practical Business Solutions', km: 'ដំណោះស្រាយអាជីវកម្មជាក់ស្តែង' },
    description: {
      en: 'Applying Management Information Systems principles to solve everyday operational and scheduling challenges.',
      km: 'ការប្រើប្រាស់ចំណេះដឹង MIS ដើម្បីដោះស្រាយបញ្ហាប្រតិបត្តិការ និងការគ្រប់គ្រងការងារប្រចាំថ្ងៃ។',
    },
  },
];
