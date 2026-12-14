import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Language, LocalizedList, LocalizedText } from '../models/portfolio.models';

const STORAGE_KEY = 'ps-portfolio-lang';

export interface Translations {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    education: string;
    contact: string;
    toggleMenu: string;
    switchTheme: string;
    switchLanguage: string;
  };
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
    supportingLead: string;
    supportingBody: string;
    roles: string[];
    exploreBtn: string;
    downloadCvBtn: string;
    locationLabel: string;
    universityLabel: string;
    languagesLabel: string;
    languagesValue: string;
    placeholderLinkNote: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    educationCardLabel: string;
    educationCardValue: string;
    locationCardLabel: string;
    locationCardValue: string;
    languagesCardLabel: string;
    languagesCardValue: string;
    focusCardLabel: string;
    focusCardValue: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      frontend: string;
      backend: string;
      fullstack: string;
      ai: string;
    };
    viewDetails: string;
    viewGithub: string;
    liveDemo: string;
    keyFeatures: string;
    inDevelopmentHeading: string;
    architectureHeading: string;
    techStackHeading: string;
    closeModal: string;
    noMatches: string;
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    institution: string;
    degree: string;
    yearStatus: string;
    location: string;
    description: string;
    highlightsTitle: string;
    highlights: string[];
  };
  goals: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directInfoTitle: string;
    emailLabel: string;
    emailPlaceholderBadge: string;
    copyEmailBtn: string;
    copiedText: string;
    locationLabel: string;
    locationValue: string;
    socialLabel: string;
    placeholderSocialNote: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailInputPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errors: {
      nameRequired: string;
      nameMin: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      subjectMin: string;
      messageRequired: string;
      messageMin: string;
    };
    noBackendNoticeTitle: string;
    noBackendNoticeBody: string;
    openMailClientBtn: string;
    copyDraftBtn: string;
    draftCopied: string;
  };
  footer: {
    role: string;
    builtWith: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHomeBtn: string;
  };
}

const DICTIONARY: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
      toggleMenu: 'Toggle navigation menu',
      switchTheme: 'Toggle dark or light mode',
      switchLanguage: 'Switch language',
    },
    hero: {
      badge: 'Third-Year MIS Student • SETEC Institute',
      heading: "Hi, I'm Pen Savin.",
      subtitle: 'Aspiring Software Engineer | AI Enthusiast',
      supportingLead: 'Building Digital Experiences Through Code.',
      supportingBody:
        "I'm passionate about building modern applications, solving real-world problems, and exploring innovative technologies.",
      roles: ['Full Stack Developer.', 'Software Developer.', 'AI Enthusiast.'],
      exploreBtn: 'Explore My Projects',
      downloadCvBtn: 'Download My CV',
      locationLabel: 'Location',
      universityLabel: 'University',
      languagesLabel: 'Languages',
      languagesValue: 'Khmer & English',
      placeholderLinkNote: 'Placeholder link',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Practical Engineering Meets AI Curiosity',
      p1: "I'm Pen Savin, a third-year Management Information Systems student passionate about full-stack development and software engineering.",
      p2: 'I enjoy transforming ideas into practical applications, building modern web experiences, solving real-world problems, and exploring AI-powered technologies.',
      p3: "I'm continuously improving my technical skills and looking for opportunities to grow as a software developer.",
      educationCardLabel: 'Education',
      educationCardValue: 'Third-Year MIS Student, SETEC Institute',
      locationCardLabel: 'Based In',
      locationCardValue: 'Phnom Penh, Cambodia',
      languagesCardLabel: 'Languages',
      languagesCardValue: 'Khmer (Native) & English',
      focusCardLabel: 'Primary Focus',
      focusCardValue: 'Full Stack Web & AI Applications',
    },
    skills: {
      eyebrow: 'Technical Stack',
      title: 'Skills & Technologies',
      subtitle:
        'Tools, frameworks, and foundations I actively use to design interfaces, build REST APIs, manage relational data, and integrate AI capabilities.',
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'Featured Projects',
      subtitle:
        'Real software applications spanning AI-assisted Khmer media dubbing, full-stack web redevelopment, and staff schedule operations.',
      filters: {
        all: 'All',
        frontend: 'Frontend',
        backend: 'Backend',
        fullstack: 'Full Stack',
        ai: 'AI Projects',
      },
      viewDetails: 'Project Details',
      viewGithub: 'GitHub Repository',
      liveDemo: 'Live Demo',
      keyFeatures: 'Key Features',
      inDevelopmentHeading: 'Currently Under Development',
      architectureHeading: 'Architecture & Technical Notes',
      techStackHeading: 'Technology Stack',
      closeModal: 'Close project details',
      noMatches: 'No projects match this filter yet.',
    },
    education: {
      eyebrow: 'Academic Background',
      title: 'Education',
      subtitle:
        'Combining business systems knowledge with hands-on software development.',
      institution: 'SETEC Institute',
      degree: "Bachelor's Degree in Management Information Systems (MIS)",
      yearStatus: 'Third-Year Student (In Progress)',
      location: 'Phnom Penh, Cambodia',
      description:
        'Studying information systems architecture, database management, web application development, C# / .NET fundamentals, and software engineering principles.',
      highlightsTitle: 'Core Focus Areas',
      highlights: [
        'Full-Stack Web Application Development',
        'Relational Database Design & SQL',
        'Systems Analysis & Business Workflows',
        'Software Engineering & API Design',
      ],
    },
    goals: {
      eyebrow: 'Looking Ahead',
      title: 'Career Goals',
      subtitle:
        'Focused on growing into an engineer who bridges clean user experiences with dependable backend systems and applied AI.',
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: "Let's Build Something Together.",
      subtitle:
        "I'm open to internship opportunities, collaboration, and interesting software development projects.",
      directInfoTitle: 'Direct Channels',
      emailLabel: 'Email Address (Placeholder)',
      emailPlaceholderBadge: 'Placeholder',
      copyEmailBtn: 'Copy Email',
      copiedText: 'Copied!',
      locationLabel: 'Location',
      locationValue: 'Phnom Penh, Cambodia',
      socialLabel: 'Profiles',
      placeholderSocialNote: 'LinkedIn URL is currently a placeholder until updated.',
      formTitle: 'Send a Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      emailInputLabel: 'Email Address',
      emailInputPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Internship inquiry / Project collaboration',
      messageLabel: 'Message',
      messagePlaceholder: 'Share details about your project, role, or collaboration idea...',
      submitBtn: 'Validate & Prepare Message',
      errors: {
        nameRequired: 'Please enter your name.',
        nameMin: 'Name must be at least 2 characters.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject.',
        subjectMin: 'Subject must be at least 3 characters.',
        messageRequired: 'Please enter your message.',
        messageMin: 'Message must be at least 10 characters.',
      },
      noBackendNoticeTitle: 'Validation Passed — Static Frontend Notice',
      noBackendNoticeBody:
        'This portfolio does not have a backend email service configured yet, so messages are not automatically transmitted. You can copy your validated message draft or open your email app below.',
      openMailClientBtn: 'Open in Email App',
      copyDraftBtn: 'Copy Message Draft',
      draftCopied: 'Draft Copied',
    },
    footer: {
      role: 'Full Stack Developer',
      builtWith: 'Built with Angular, TypeScript & Tailwind CSS',
      rights: 'All rights reserved.',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description:
        "The route you requested doesn't exist in this portfolio. Let's get you back to the main showcase.",
      backHomeBtn: 'Back to Portfolio',
    },
  },
  km: {
    nav: {
      home: 'ទំព័រដើម',
      about: 'អំពីខ្ញុំ',
      skills: 'ជំនាញ',
      projects: 'គម្រោង',
      education: 'ការសិក្សា',
      contact: 'ទំនាក់ទំនង',
      toggleMenu: 'បើក/បិទម៉ឺនុយ',
      switchTheme: 'ប្តូរពន្លឺ ឬងងឹត',
      switchLanguage: 'ប្តូរភាសា',
    },
    hero: {
      badge: 'និស្សិត MIS ឆ្នាំទី៣ • វិទ្យាស្ថានស៊ីតិក (SETEC Institute)',
      heading: 'សួស្តី ខ្ញុំឈ្មោះ ប៉ែន សាវិន្ទ។',
      subtitle: 'អ្នកអភិវឌ្ឍសូហ្វវែរ (Software Engineer) | ចូលចិត្តបច្ចេកវិទ្យា AI',
      supportingLead: 'បង្កើតបទពិសោធន៍ឌីជីថលតាមរយៈការសរសេរកូដ។',
      supportingBody:
        'ខ្ញុំមានចំណង់ចំណូលចិត្តក្នុងការបង្កើតកម្មវិធីទំនើប ដោះស្រាយបញ្ហាជាក់ស្តែង និងស្វែងយល់ពីបច្ចេកវិទ្យាថ្មីៗ។',
      roles: ['អ្នកអភិវឌ្ឍ Full Stack។', 'អ្នកអភិវឌ្ឍសូហ្វវែរ។', 'អ្នកចូលចិត្តបច្ចេកវិទ្យា AI។'],
      exploreBtn: 'មើលគម្រោងរបស់ខ្ញុំ',
      downloadCvBtn: 'ទាញយក CV របស់ខ្ញុំ',
      locationLabel: 'ទីតាំង',
      universityLabel: 'សាកលវិទ្យាល័យ',
      languagesLabel: 'ភាសា',
      languagesValue: 'ខ្មែរ និង អង់គ្លេស',
      placeholderLinkNote: 'តំណភ្ជាប់បណ្តោះអាសន្ន',
    },
    about: {
      eyebrow: 'អំពីខ្ញុំ',
      title: 'ការអភិវឌ្ឍកម្មវិធីជាក់ស្តែង និងចំណាប់អារម្មណ៍លើ AI',
      p1: 'ខ្ញុំឈ្មោះ ប៉ែន សាវិន្ទ ជានិស្សិតឆ្នាំទី៣ ផ្នែកគ្រប់គ្រងប្រព័ន្ធព័ត៌មានវិទ្យា (MIS) ដែលមានចំណង់ចំណូលចិត្តលើការអភិវឌ្ឍ Full-Stack និងវិស្វកម្មសូហ្វវែរ។',
      p2: 'ខ្ញុំរីករាយក្នុងការបំប្លែងគំនិតទៅជាកម្មវិធីប្រើប្រាស់ជាក់ស្តែង បង្កើតគេហទំព័រទំនើប ដោះស្រាយបញ្ហាពិត និងស្វែងយល់ពីបច្ចេកវិទ្យា AI។',
      p3: 'ខ្ញុំតែងតែពង្រឹងជំនាញបច្ចេកទេសរបស់ខ្ញុំជាបន្តបន្ទាប់ និងស្វែងរកឱកាសដើម្បីអភិវឌ្ឍខ្លួនជាអ្នកអភិវឌ្ឍសូហ្វវែរ។',
      educationCardLabel: 'ការសិក្សា',
      educationCardValue: 'និស្សិត MIS ឆ្នាំទី៣, SETEC Institute',
      locationCardLabel: 'ទីតាំង',
      locationCardValue: 'រាជធានីភ្នំពេញ, កម្ពុជា',
      languagesCardLabel: 'ភាសា',
      languagesCardValue: 'ខ្មែរ (ភាសាដើម) និង អង់គ្លេស',
      focusCardLabel: 'គោលដៅចម្បង',
      focusCardValue: 'គេហទំព័រ Full Stack និងកម្មវិធី AI',
    },
    skills: {
      eyebrow: 'ជំនាញបច្ចេកទេស',
      title: 'ជំនាញ និងបច្ចេកវិទ្យា',
      subtitle:
        'ឧបករណ៍ និងបច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់សម្រាប់ការរចនាផ្ទាំង UI ការបង្កើត REST API ការគ្រប់គ្រងទិន្នន័យ និងការភ្ជាប់ AI APIs។',
    },
    projects: {
      eyebrow: 'ស្នាដៃសំខាន់ៗ',
      title: 'គម្រោងឆ្នើមរបស់ខ្ញុំ',
      subtitle:
        'គម្រោងកម្មវិធីជាក់ស្តែងរួមមាន ការបកប្រែ និងបញ្ចូលសំឡេង AI ជាភាសាខ្មែរ គេហទំព័ររោងភាពយន្ត និងប្រព័ន្ធគ្រប់គ្រងវេនការងារបុគ្គលិក។',
      filters: {
        all: 'ទាំងអស់',
        frontend: 'Frontend',
        backend: 'Backend',
        fullstack: 'Full Stack',
        ai: 'គម្រោង AI',
      },
      viewDetails: 'ព័ត៌មានលម្អិត',
      viewGithub: 'កូដនៅលើ GitHub',
      liveDemo: 'សាកល្បងផ្ទាល់',
      keyFeatures: 'មុខងារសំខាន់ៗ',
      inDevelopmentHeading: 'មុខងារដែលកំពុងអភិវឌ្ឍបន្ថែម',
      architectureHeading: 'រចនាសម្ព័ន្ធ និងព័ត៌មានបច្ចេកទេស',
      techStackHeading: 'បច្ចេកវិទ្យាប្រើប្រាស់',
      closeModal: 'បិទព័ត៌មានលម្អិត',
      noMatches: 'មិនទាន់មានគម្រោងក្នុងប្រភេទនេះទេ។',
    },
    education: {
      eyebrow: 'ប្រវត្តិការសិក្សា',
      title: 'ការអប់រំ',
      subtitle: 'ផ្សំចំណេះដឹងប្រព័ន្ធព័ត៌មានវិទ្យាអាជីវកម្មជាមួយការអនុវត្តសរសេរកូដជាក់ស្តែង។',
      institution: 'វិទ្យាស្ថានស៊ីតិក (SETEC Institute)',
      degree: 'បរិញ្ញាបត្រ ផ្នែកគ្រប់គ្រងប្រព័ន្ធព័ត៌មានវិទ្យា (MIS)',
      yearStatus: 'និស្សិតឆ្នាំទី៣ (កំពុងសិក្សា)',
      location: 'រាជធានីភ្នំពេញ, កម្ពុជា',
      description:
        'សិក្សាលើរចនាសម្ព័ន្ធប្រព័ន្ធព័ត៌មានវិទ្យា ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ ការអភិវឌ្ឍគេហទំព័រ មូលដ្ឋានគ្រឹះ C# / .NET និងគោលការណ៍វិស្វកម្មសូហ្វវែរ។',
      highlightsTitle: 'ចំណុចសំខាន់នៃការសិក្សា',
      highlights: [
        'ការអភិវឌ្ឍកម្មវិធីគេហទំព័រ Full-Stack',
        'ការរចនាមូលដ្ឋានទិន្នន័យ និង SQL',
        'ការវិភាគប្រព័ន្ធ និងលំហូរការងារអាជីវកម្ម',
        'វិស្វកម្មសូហ្វវែរ និងការរចនា API',
      ],
    },
    goals: {
      eyebrow: 'ទិសដៅអនាគត',
      title: 'គោលដៅអាជីព',
      subtitle:
        'ផ្តោតលើការអភិវឌ្ឍខ្លួនជាវិស្វករសូហ្វវែរដែលអាចផ្សារភ្ជាប់ផ្ទាំង UI ស្អាតជាមួយប្រព័ន្ធ Backend រឹងមាំ និងបច្ចេកវិទ្យា AI។',
    },
    contact: {
      eyebrow: 'ទាក់ទងមកខ្ញុំ',
      title: 'តោះសាងសង់គម្រោងជាមួយគ្នា។',
      subtitle:
        'ខ្ញុំបើកចំហសម្រាប់ឱកាសហាត់ការ (Internship) ការសហការ និងគម្រោងអភិវឌ្ឍសូហ្វវែរគួរឱ្យចាប់អារម្មណ៍។',
      directInfoTitle: 'បណ្តាញទំនាក់ទំនង',
      emailLabel: 'អ៊ីមែល (Placeholder)',
      emailPlaceholderBadge: 'បណ្តោះអាសន្ន',
      copyEmailBtn: 'ចម្លងអ៊ីមែល',
      copiedText: 'បានចម្លង!',
      locationLabel: 'ទីតាំង',
      locationValue: 'រាជធានីភ្នំពេញ, កម្ពុជា',
      socialLabel: 'បណ្តាញសង្គម',
      placeholderSocialNote: 'តំណភ្ជាប់ LinkedIn គឺជាតំណភ្ជាប់បណ្តោះអាសន្ន។',
      formTitle: 'ផ្ញើសារទំនាក់ទំនង',
      nameLabel: 'ឈ្មោះរបស់អ្នក',
      namePlaceholder: 'បញ្ចូលឈ្មោះរបស់អ្នក',
      emailInputLabel: 'អាសយដ្ឋានអ៊ីមែល',
      emailInputPlaceholder: 'you@example.com',
      subjectLabel: 'ប្រធានបទ',
      subjectPlaceholder: 'ឱកាសហាត់ការ / ការសហការគម្រោង',
      messageLabel: 'សារ',
      messagePlaceholder: 'សរសេរព័ត៌មានលម្អិតអំពីគម្រោង ឬការសហការរបស់អ្នក...',
      submitBtn: 'ផ្ទៀងផ្ទាត់ និងរៀបចំសារ',
      errors: {
        nameRequired: 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។',
        nameMin: 'ឈ្មោះត្រូវមានយ៉ាងតិច ២ តួអក្សរ។',
        emailRequired: 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែល។',
        emailInvalid: 'សូមបញ្ចូលអ៊ីមែលឱ្យបានត្រឹមត្រូវ។',
        subjectRequired: 'សូមបញ្ចូលប្រធានបទ។',
        subjectMin: 'ប្រធានបទត្រូវមានយ៉ាងតិច ៣ តួអក្សរ។',
        messageRequired: 'សូមបញ្ចូលសាររបស់អ្នក។',
        messageMin: 'សារត្រូវមានយ៉ាងតិច ១០ តួអក្សរ។',
      },
      noBackendNoticeTitle: 'ការផ្ទៀងផ្ទាត់ជោគជ័យ — គេហទំព័រ Frontend មិនទាន់មាន Backend',
      noBackendNoticeBody:
        'គេហទំព័រនេះមិនទាន់ភ្ជាប់សេវាកម្មផ្ញើអ៊ីមែល Backend នៅឡើយទេ ដូច្នេះសារមិនត្រូវបានផ្ញើដោយស្វ័យប្រវត្តិទេ។ អ្នកអាចចម្លងខ្លឹមសារសារ ឬបើកកម្មវិធីអ៊ីមែលខាងក្រោម។',
      openMailClientBtn: 'បើកកម្មវិធីអ៊ីមែល',
      copyDraftBtn: 'ចម្លងខ្លឹមសារសារ',
      draftCopied: 'បានចម្លងសារ',
    },
    footer: {
      role: 'អ្នកអភិវឌ្ឍ Full Stack',
      builtWith: 'បង្កើតដោយ Angular, TypeScript និង Tailwind CSS',
      rights: 'រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    },
    notFound: {
      code: '404',
      title: 'រកមិនឃើញទំព័រនេះទេ',
      description: 'ទំព័រដែលអ្នកបានស្វែងរកមិនមាននៅក្នុងគេហទំព័រនេះទេ។ សូមត្រឡប់ទៅទំព័រដើមវិញ។',
      backHomeBtn: 'ត្រឡប់ទៅទំព័រដើម',
    },
  },
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly lang = signal<Language>(this.readInitialLanguage());
  readonly t = computed(() => DICTIONARY[this.lang()]);

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
      }
      this.updateSeoMeta(current);
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Ignore storage errors
      }
    });
  }

  toggleLanguage(): void {
    this.lang.update((current) => (current === 'en' ? 'km' : 'en'));
  }

  setLanguage(lang: Language): void {
    this.lang.set(lang);
  }

  pick(text: LocalizedText): string {
    return text[this.lang()];
  }

  pickList(list: LocalizedList): string[] {
    return list[this.lang()];
  }

  private updateSeoMeta(lang: Language): void {
    const title =
      lang === 'en'
        ? 'Pen Savin | Full Stack Developer'
        : 'ប៉ែន សាវិន្ទ | Full Stack Developer';
    const description =
      lang === 'en'
        ? 'Portfolio of Pen Savin — Full Stack Developer and third-year MIS student at SETEC Institute in Phnom Penh, Cambodia.'
        : 'គេហទំព័រស្នាដៃរបស់ ប៉ែន សាវិន្ទ — អ្នកអភិវឌ្ឍ Full Stack និងនិស្សិត MIS ឆ្នាំទី៣ នៅវិទ្យាស្ថានស៊ីតិក។';

    this.titleService.setTitle(title);
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
  }

  private readInitialLanguage(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'en' || stored === 'km') {
        return stored;
      }
    } catch {
      // Default to English
    }
    return 'en';
  }
}
