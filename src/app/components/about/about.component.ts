import { Component, inject } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section id="about" class="py-20 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          appRevealOnScroll
          class="grid items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <!-- Left: Larger Rounded Portrait -->
          <div class="lg:col-span-5">
            <div
              class="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div
                class="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-transparent to-violet-500/20"
                aria-hidden="true"
              ></div>
              <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-800">
                <img
                  [src]="profile.portraitPath"
                  [alt]="profile.portraitAlt"
                  width="388"
                  height="512"
                  loading="lazy"
                  class="h-full w-full object-cover object-top"
                />
              </div>
              <div
                class="relative mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 dark:bg-slate-950/70"
              >
                <div>
                  <p class="text-sm font-bold text-slate-900 dark:text-white">
                    {{ profile.name }}
                  </p>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    SETEC Institute • MIS Year 3
                  </p>
                </div>
                <span
                  class="rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400"
                >
                  Phnom Penh
                </span>
              </div>
            </div>
          </div>

          <!-- Right: Personal Introduction & Quick Metadata -->
          <div class="lg:col-span-7">
            <span
              class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400"
            >
              <span class="h-px w-6 bg-blue-500"></span>
              {{ i18n.t().about.eyebrow }}
            </span>

            <h2
              class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            >
              {{ i18n.t().about.title }}
            </h2>

            <div class="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{{ i18n.t().about.p1 }}</p>
              <p>{{ i18n.t().about.p2 }}</p>
              <p>{{ i18n.t().about.p3 }}</p>
            </div>

            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              <div
                class="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
              >
                <p class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().about.educationCardLabel }}
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.educationCardValue }}
                </p>
              </div>

              <div
                class="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
              >
                <p class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().about.locationCardLabel }}
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.locationCardValue }}
                </p>
              </div>

              <div
                class="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
              >
                <p class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().about.languagesCardLabel }}
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.languagesCardValue }}
                </p>
              </div>

              <div
                class="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-800/80 dark:bg-slate-900/50"
              >
                <p class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().about.focusCardLabel }}
                </p>
                <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.focusCardValue }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PERSONAL_PROFILE;
}
