import {
  Component,
  HostListener,
  inject,
  input,
  output,
} from '@angular/core';
import { ProjectItem } from '../../core/models/portfolio.models';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  template: `
    @if (project(); as item) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'modal-title-' + item.id"
        (click)="onBackdropClick($event)"
      >
        <div
          class="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
        >
          <button
            type="button"
            (click)="close.emit()"
            [attr.aria-label]="i18n.t().projects.closeModal"
            class="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 transition hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div class="aspect-[16/9] w-full overflow-hidden bg-slate-950">
            <img
              [src]="item.image"
              [alt]="i18n.pick(item.imageAlt)"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="space-y-5 p-6">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="font-semibold text-blue-600 dark:text-blue-400">
                  PROJECT {{ item.number }}
                </span>
                <span class="text-slate-400">•</span>
                <span class="text-slate-500 dark:text-slate-400">
                  {{ i18n.pick(item.statusLabel) }}
                </span>
              </div>
              <h3
                [id]="'modal-title-' + item.id"
                class="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
              >
                {{ i18n.pick(item.title) }}
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ i18n.pick(item.description) }}
              </p>
            </div>

            <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <h4 class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().projects.architectureHeading }}
              </h4>
              <p class="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {{ i18n.pick(item.architectureNote) }}
              </p>
            </div>

            <div>
              <h4 class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().projects.keyFeatures }}
              </h4>
              <ul class="mt-2.5 grid gap-2 sm:grid-cols-2">
                @for (feat of i18n.pickList(item.features); track feat) {
                  <li class="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"></span>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>
            </div>

            @if (item.inDevelopmentFeatures; as wip) {
              <div class="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <h4 class="text-xs font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-300">
                  {{ i18n.t().projects.inDevelopmentHeading }}
                </h4>
                <ul class="mt-2 space-y-1.5">
                  @for (wipItem of i18n.pickList(wip); track wipItem) {
                    <li class="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-100">
                      <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"></span>
                      <span>{{ wipItem }}</span>
                    </li>
                  }
                </ul>
              </div>
            }

            <div class="flex flex-wrap gap-1.5">
              @for (tech of item.technologies; track tech) {
                <span
                  class="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {{ tech }}
                </span>
              }
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              @if (item.githubUrl) {
                <a
                  [href]="item.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <span>{{ i18n.t().projects.viewGithub }}</span>
                </a>
              } @else if (item.githubNote) {
                <span class="text-xs text-slate-500 dark:text-slate-400">
                  {{ i18n.pick(item.githubNote) }}
                </span>
              }

              @if (item.liveDemoNote) {
                <span class="text-xs text-slate-500 dark:text-slate-400">
                  {{ i18n.pick(item.liveDemoNote) }}
                </span>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProjectModalComponent {
  readonly i18n = inject(I18nService);
  readonly project = input<ProjectItem | null>(null);
  readonly close = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.project()) {
      this.close.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
