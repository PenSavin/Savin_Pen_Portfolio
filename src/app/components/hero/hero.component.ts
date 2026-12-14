import {
  Component,
  OnDestroy,
  OnInit,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section
      id="home"
      class="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <!-- Ambient Background Glows -->
      <div
        class="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-600/20"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/15"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <!-- Left Column: Copy & CTAs -->
          <div class="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <div
              class="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300"
            >
              <span class="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>{{ i18n.t().hero.badge }}</span>
            </div>

            <h1
              class="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {{ i18n.t().hero.heading }}
            </h1>

            <!-- Animated Typing Effect -->
            <div
              class="mt-4 flex min-h-[2.5rem] items-center justify-center text-xl font-bold sm:text-2xl lg:justify-start"
              aria-live="polite"
            >
              <span
                class="bg-gradient-to-r from-blue-600 via-sky-500 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-400"
              >
                {{ typedRole() }}
              </span>
              <span
                class="ml-0.5 inline-block h-6 w-0.5 bg-blue-500 animate-caret"
                aria-hidden="true"
              ></span>
            </div>

            <p class="mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              {{ i18n.t().hero.subtitle }}
            </p>

            <div class="mt-6 space-y-2.5">
              <p class="text-lg font-semibold text-slate-800 dark:text-slate-100">
                {{ i18n.t().hero.supportingLead }}
              </p>
              <p
                class="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300"
              >
                {{ i18n.t().hero.supportingBody }}
              </p>
            </div>

            <!-- Primary CTA Buttons -->
            <div
              class="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
            >
              <a
                href="#projects"
                (click)="scrollToProjects($event)"
                class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-blue-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>{{ i18n.t().hero.exploreBtn }}</span>
                <svg
                  viewBox="0 0 24 24"
                  class="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </a>

              <a
                [href]="profile.cvPath"
                [download]="profile.cvFileName"
                class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-blue-400/60 dark:hover:text-blue-400"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="h-4 w-4 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                  />
                </svg>
                <span>{{ i18n.t().hero.downloadCvBtn }}</span>
              </a>
            </div>

            <!-- Social Links & Quick Facts -->
            <div
              class="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <a
                [href]="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                [href]="profile.linkedinUrl"
                target="_blank"
                rel="noopener noreferrer"
                [title]="i18n.t().hero.placeholderLinkNote"
                class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                <svg viewBox="0 0 24 24" class="h-4 w-4 text-blue-500" fill="currentColor" aria-hidden="true">
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  />
                </svg>
                <span>LinkedIn</span>
                <span
                  class="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                >
                  Placeholder
                </span>
              </a>

              <span class="hidden h-4 w-px bg-slate-300 sm:inline-block dark:bg-slate-800"></span>

              <span class="text-xs font-medium text-slate-500 dark:text-slate-400">
                Phnom Penh, Cambodia • {{ i18n.t().hero.languagesValue }}
              </span>
            </div>
          </div>

          <!-- Right Column: Official Portrait -->
          <div class="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div class="group relative">
              <!-- Subtle Electric Blue + Violet Glow -->
              <div
                class="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-500/35 via-sky-400/20 to-violet-500/35 opacity-80 blur-2xl transition duration-500 group-hover:opacity-100"
                aria-hidden="true"
              ></div>

              <!-- Circular / Softly Rounded Portrait Frame -->
              <div
                class="relative h-64 w-64 overflow-hidden rounded-full border-2 border-blue-400/50 bg-slate-900 p-1.5 shadow-2xl shadow-blue-500/20 transition duration-500 group-hover:scale-[1.02] group-hover:border-blue-400 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem] dark:border-blue-500/50"
              >
                <div class="h-full w-full overflow-hidden rounded-full bg-slate-800">
                  <img
                    [src]="profile.portraitPath"
                    [alt]="profile.portraitAlt"
                    width="388"
                    height="512"
                    class="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly i18n = inject(I18nService);
  readonly profile = PERSONAL_PROFILE;
  readonly typedRole = signal('');

  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      // Restart typing cycle cleanly when language changes
      const roles = this.i18n.t().hero.roles;
      this.roleIndex = 0;
      this.charIndex = 0;
      this.deleting = false;
      this.typedRole.set(roles[0] ?? '');
      this.scheduleTick(true);
    });
  }

  ngOnInit(): void {
    this.scheduleTick(false);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  scrollToProjects(event: Event): void {
    event.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private scheduleTick(reset: boolean): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.typedRole.set(this.i18n.t().hero.roles[0] ?? 'Full Stack Developer.');
      return;
    }
    const delay = reset ? 1100 : 75;
    this.timer = setTimeout(() => this.tick(), delay);
  }

  private tick(): void {
    const roles = this.i18n.t().hero.roles;
    if (!roles.length) {
      return;
    }
    const currentWord = roles[this.roleIndex % roles.length];

    if (!this.deleting) {
      this.charIndex = Math.min(this.charIndex + 1, currentWord.length);
      this.typedRole.set(currentWord.slice(0, this.charIndex));

      if (this.charIndex === currentWord.length) {
        this.deleting = true;
        this.timer = setTimeout(() => this.tick(), 1700);
        return;
      }
      this.timer = setTimeout(() => this.tick(), 65);
    } else {
      this.charIndex = Math.max(this.charIndex - 1, 0);
      this.typedRole.set(currentWord.slice(0, this.charIndex));

      if (this.charIndex === 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % roles.length;
        this.timer = setTimeout(() => this.tick(), 300);
        return;
      }
      this.timer = setTimeout(() => this.tick(), 38);
    }
  }
}
