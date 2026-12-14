import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      id="education"
      class="border-t border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#080D21]/70"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div appRevealOnScroll class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400"
          >
            <span class="h-px w-6 bg-blue-500"></span>
            {{ i18n.t().education.eyebrow }}
          </span>
          <h2
            class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {{ i18n.t().education.title }}
          </h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {{ i18n.t().education.subtitle }}
          </p>
        </div>

        <div
          appRevealOnScroll
          [revealDelay]="90"
          class="mt-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div class="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div class="lg:col-span-7">
              <div class="flex flex-wrap items-center gap-3">
                <span
                  class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <div>
                  <h3 class="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                    {{ i18n.t().education.institution }}
                  </h3>
                  <p class="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {{ i18n.t().education.location }}
                  </p>
                </div>
              </div>

              <div class="mt-6 space-y-2">
                <p class="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {{ i18n.t().education.degree }}
                </p>
                <span
                  class="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                  {{ i18n.t().education.yearStatus }}
                </span>
              </div>

              <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {{ i18n.t().education.description }}
              </p>
            </div>

            <div
              class="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <h4
                class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400"
              >
                {{ i18n.t().education.highlightsTitle }}
              </h4>
              <ul class="mt-4 space-y-3">
                @for (item of i18n.t().education.highlights; track item) {
                  <li class="flex items-start gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                    <span
                      class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400"
                    >
                      <svg viewBox="0 0 24 24" class="h-3 w-3" fill="none" stroke="currentColor" stroke-width="3">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EducationComponent {
  readonly i18n = inject(I18nService);
}
