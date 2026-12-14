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
      class="pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- Left Column -->
          <div class="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
              {{ i18n.t().hero.badge }}
            </p>

            <h1
              class="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white"
            >
              {{ i18n.t().hero.heading }}
            </h1>

            <!-- Typing Role -->
            <div
              class="mt-3 flex min-h-[2rem] items-center justify-center text-lg font-semibold text-blue-600 sm:text-xl lg:justify-start dark:text-blue-400"
              aria-live="polite"
            >
              <span>{{ typedRole() }}</span>
              <span
                class="ml-0.5 inline-block h-5 w-0.5 bg-blue-500 animate-caret"
                aria-hidden="true"
              ></span>
            </div>

            <p class="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              {{ i18n.t().hero.subtitle }}
            </p>

            <p class="mt-6 text-base font-medium text-slate-800 dark:text-slate-200">
              {{ i18n.t().hero.supportingLead }}
            </p>
            <p
              class="mt-2 mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:mx-0 dark:text-slate-400"
            >
              {{ i18n.t().hero.supportingBody }}
            </p>

            <!-- Buttons -->
            <div class="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                (click)="scrollToProjects($event)"
                class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>{{ i18n.t().hero.exploreBtn }}</span>
              </a>

              <a
                [href]="profile.cvPath"
                [download]="profile.cvFileName"
                class="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
              >
                <span>{{ i18n.t().hero.downloadCvBtn }}</span>
              </a>
            </div>

            <!-- Simple Links -->
            <div
              class="mt-7 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-500 lg:justify-start dark:text-slate-400"
            >
              <a
                [href]="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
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
                class="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
              >
                <svg viewBox="0 0 24 24" class="h-4 w-4 text-blue-500" fill="currentColor" aria-hidden="true">
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  />
                </svg>
                <span>LinkedIn (Placeholder)</span>
              </a>

              <span>Phnom Penh, Cambodia</span>
            </div>
          </div>

          <!-- Right Column: Clean Softly Rounded Portrait -->
          <div class="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div class="relative">
              <div
                class="pointer-events-none absolute -inset-2 rounded-full bg-blue-500/20 blur-2xl"
                aria-hidden="true"
              ></div>
              <div
                class="relative h-56 w-56 overflow-hidden rounded-full border-2 border-blue-500/40 bg-slate-900 shadow-lg transition duration-300 hover:scale-[1.02] sm:h-72 sm:w-72"
              >
                <img
                  [src]="profile.portraitPath"
                  [alt]="profile.portraitAlt"
                  width="388"
                  height="512"
                  class="h-full w-full object-cover object-top"
                />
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
