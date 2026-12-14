import { Component, inject } from '@angular/core';
import { SKILL_GROUPS } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { TechIconComponent } from '../../shared/components/tech-icon/tech-icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [TechIconComponent, RevealOnScrollDirective],
  template: `
    <section
      id="skills"
      class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div appRevealOnScroll class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {{ i18n.t().skills.eyebrow }}
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {{ i18n.t().skills.title }}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {{ i18n.t().skills.subtitle }}
          </p>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          @for (group of skillGroups; track group.id) {
            <div
              appRevealOnScroll
              class="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <h3 class="text-base font-bold text-slate-900 dark:text-white">
                {{ i18n.pick(group.title) }}
              </h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {{ i18n.pick(group.subtitle) }}
              </p>

              <div class="mt-4 flex flex-wrap gap-2">
                @for (item of group.items; track item.id) {
                  <div
                    class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:border-blue-500/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200"
                  >
                    <span class="text-blue-600 dark:text-blue-400">
                      <app-tech-icon [iconKey]="item.iconKey" />
                    </span>
                    <span>{{ item.name }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly i18n = inject(I18nService);
  readonly skillGroups = SKILL_GROUPS;
}
