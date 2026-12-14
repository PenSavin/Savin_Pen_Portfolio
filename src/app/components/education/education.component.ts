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
      class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div appRevealOnScroll class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {{ i18n.t().education.eyebrow }}
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {{ i18n.t().education.title }}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {{ i18n.t().education.subtitle }}
          </p>
        </div>

        <div
          appRevealOnScroll
          class="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div class="grid gap-8 lg:grid-cols-12">
            <div class="lg:col-span-7">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-xl font-bold text-slate-900 dark:text-white">
                  {{ i18n.t().education.institution }}
                </h3>
                <span class="rounded-md bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {{ i18n.t().education.yearStatus }}
                </span>
              </div>

              <p class="mt-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                {{ i18n.t().education.degree }}
              </p>
              <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {{ i18n.t().education.location }}
              </p>

              <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ i18n.t().education.description }}
              </p>
            </div>

            <div class="border-t border-slate-200 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-slate-800">
              <h4 class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().education.highlightsTitle }}
              </h4>
              <ul class="mt-3 space-y-2">
                @for (item of i18n.t().education.highlights; track item) {
                  <li class="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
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
