import { Component, inject } from '@angular/core';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer
      class="border-t border-slate-200/80 py-8 dark:border-slate-800/80"
    >
      <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-[11px] font-bold text-white"
          >
            {{ profile.initials }}
          </span>
          <span class="font-semibold text-slate-900 dark:text-white">{{ profile.name }}</span>
          <span>•</span>
          <span>{{ i18n.t().footer.role }}</span>
        </div>

        <div class="flex items-center gap-4">
          <a
            [href]="profile.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            [href]="profile.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <span>© {{ currentYear }}</span>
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
