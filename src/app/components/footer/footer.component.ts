import { Component, inject } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer
      class="border-t border-slate-200/80 bg-white/80 py-10 dark:border-slate-800/80 dark:bg-[#040714]"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          class="flex flex-col items-center justify-between gap-6 sm:flex-row"
        >
          <!-- PS Logo & Identity -->
          <div class="flex items-center gap-3">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-extrabold text-white shadow-md shadow-blue-500/20"
            >
              {{ profile.initials }}
            </span>
            <div>
              <p class="text-sm font-bold text-slate-900 dark:text-white">
                {{ profile.name }}
              </p>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                {{ i18n.t().footer.role }}
              </p>
            </div>
          </div>

          <!-- Social Links -->
          <div class="flex items-center gap-3">
            <a
              [href]="profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pen Savin GitHub"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            <a
              [href]="profile.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pen Savin LinkedIn (Placeholder)"
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                />
              </svg>
            </a>
          </div>
        </div>

        <div
          class="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/70 dark:text-slate-400"
        >
          <p>© {{ currentYear }} {{ profile.name }}. {{ i18n.t().footer.rights }}</p>
          <p>{{ i18n.t().footer.builtWith }}</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(I18nService);
  readonly profile = PERSONAL_PROFILE;
  readonly currentYear = new Date().getFullYear();
}
