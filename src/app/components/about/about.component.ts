import { Component, inject } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <section id="about" class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70">
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          appRevealOnScroll
          class="grid items-center gap-10 lg:grid-cols-12"
        >
          <!-- Left: Simple Rounded Portrait -->
          <div class="lg:col-span-4">
            <div
              class="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800"
            >
              <img
                [src]="profile.portraitPath"
                [alt]="profile.portraitAlt"
                width="388"
                height="512"
                loading="lazy"
                class="aspect-[4/5] h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <!-- Right: Intro & Clean Facts -->
          <div class="lg:col-span-8">
            <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
              {{ i18n.t().about.eyebrow }}
            </p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {{ i18n.t().about.title }}
            </h2>

            <div class="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              <p>{{ i18n.t().about.p1 }}</p>
              <p>{{ i18n.t().about.p2 }}</p>
              <p>{{ i18n.t().about.p3 }}</p>
            </div>

            <dl class="mt-7 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
              <div>
                <dt class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().about.educationCardLabel }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.educationCardValue }}
                </dd>
              </div>
              <div>
                <dt class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().about.locationCardLabel }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.locationCardValue }}
                </dd>
              </div>
              <div>
                <dt class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().about.languagesCardLabel }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.languagesCardValue }}
                </dd>
              </div>
              <div>
                <dt class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().about.focusCardLabel }}
                </dt>
                <dd class="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().about.focusCardValue }}
                </dd>
              </div>
            </dl>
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
