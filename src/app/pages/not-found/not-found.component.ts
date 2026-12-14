import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section
      class="flex min-h-[78vh] items-center justify-center px-4 pt-24 pb-16 sm:px-6 lg:px-8"
    >
      <div
        class="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12 dark:border-slate-800 dark:bg-[#0B1124]/90"
      >
        <span
          class="inline-block bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text font-mono text-6xl font-extrabold text-transparent sm:text-7xl"
        >
          {{ i18n.t().notFound.code }}
        </span>
        <h1 class="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          {{ i18n.t().notFound.title }}
        </h1>
        <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {{ i18n.t().notFound.description }}
        </p>
        <div class="mt-8">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5"
          >
            <span>{{ i18n.t().notFound.backHomeBtn }}</span>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundComponent {
  readonly i18n = inject(I18nService);
}
