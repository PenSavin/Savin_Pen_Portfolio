import { Component, inject } from '@angular/core';
import { CAREER_GOALS } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-career-goals',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section
      id="career-goals"
      class="border-b border-slate-200/70 bg-slate-100/60 pb-20 sm:pb-24 dark:border-slate-800/70 dark:bg-[#080D21]/70"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div appRevealOnScroll class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-violet-600 uppercase dark:text-violet-400"
          >
            <span class="h-px w-6 bg-violet-500"></span>
            {{ i18n.t().goals.eyebrow }}
          </span>
          <h2
            class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {{ i18n.t().goals.title }}
          </h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {{ i18n.t().goals.subtitle }}
          </p>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (goal of goals; track goal.id; let idx = $index) {
            <div
              appRevealOnScroll
              [revealDelay]="idx * 75"
              class="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 transition group-hover:from-blue-600 group-hover:to-violet-600 group-hover:text-white dark:text-blue-400"
              >
                @switch (goal.iconKey) {
                  @case ('fullstack') {
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="7" rx="2" />
                      <rect x="3" y="13" width="18" height="7" rx="2" />
                    </svg>
                  }
                  @case ('engineering') {
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3m-5 2l2-10" />
                    </svg>
                  }
                  @case ('ai') {
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
                      <path d="M18.5 14.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2z" />
                    </svg>
                  }
                  @case ('business') {
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 20h18M5 16V9m5 7V5m5 11v-5m4 5V8" stroke-linecap="round" />
                    </svg>
                  }
                }
              </div>

              <h3 class="mt-4 text-base font-bold text-slate-900 dark:text-white">
                {{ i18n.pick(goal.title) }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ i18n.pick(goal.description) }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class CareerGoalsComponent {
  readonly i18n = inject(I18nService);
  readonly goals = CAREER_GOALS;
}
