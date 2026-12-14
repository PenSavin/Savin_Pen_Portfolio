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
      class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div appRevealOnScroll class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-violet-600 uppercase dark:text-violet-400">
            {{ i18n.t().goals.eyebrow }}
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {{ i18n.t().goals.title }}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {{ i18n.t().goals.subtitle }}
          </p>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          @for (goal of goals; track goal.id) {
            <div
              appRevealOnScroll
              class="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">
                {{ i18n.pick(goal.title) }}
              </h3>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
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
