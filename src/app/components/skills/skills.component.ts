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
      class="border-y border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#080D21]/70"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div appRevealOnScroll class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400"
          >
            <span class="h-px w-6 bg-blue-500"></span>
            {{ i18n.t().skills.eyebrow }}
          </span>
          <h2
            class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {{ i18n.t().skills.title }}
          </h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {{ i18n.t().skills.subtitle }}
          </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">
          @for (group of skillGroups; track group.id; let idx = $index) {
            <div
              appRevealOnScroll
              [revealDelay]="idx * 75"
              class="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm transition duration-300 hover:border-blue-500/40 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-blue-500/40"
            >
              <div class="mb-5">
                <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                  {{ i18n.pick(group.title) }}
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {{ i18n.pick(group.subtitle) }}
                </p>
              </div>

              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                @for (item of group.items; track item.id) {
                  <div
                    class="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-500/50 dark:hover:bg-slate-900"
                  >
                    <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200"
                      [class]="accentClass(item.accent)"
                    >
                      <app-tech-icon [iconKey]="item.iconKey" />
                    </span>
                    <span class="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {{ item.name }}
                    </span>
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

  accentClass(accent: 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber'): string {
    switch (accent) {
      case 'violet':
        return 'bg-violet-500/12 text-violet-600 group-hover:bg-violet-500/20 dark:text-violet-400';
      case 'cyan':
        return 'bg-sky-500/12 text-sky-600 group-hover:bg-sky-500/20 dark:text-sky-400';
      case 'emerald':
        return 'bg-emerald-500/12 text-emerald-600 group-hover:bg-emerald-500/20 dark:text-emerald-400';
      case 'amber':
        return 'bg-amber-500/12 text-amber-600 group-hover:bg-amber-500/20 dark:text-amber-400';
      default:
        return 'bg-blue-500/12 text-blue-600 group-hover:bg-blue-500/20 dark:text-blue-400';
    }
  }
}
