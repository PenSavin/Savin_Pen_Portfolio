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
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'modal-title-' + item.id"
        (click)="onBackdropClick($event)"
      >
        <div
          class="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0B1124]"
        >
          <!-- Close Button -->
          <button
            type="button"
            (click)="close.emit()"
            [attr.aria-label]="i18n.t().projects.closeModal"
            class="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:border-blue-500 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-blue-400"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <!-- Screenshot Header -->
          <div class="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
            <img
              [src]="item.image"
              [alt]="i18n.pick(item.imageAlt)"
              class="h-full w-full object-cover"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"
            ></div>
            <div class="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-2">
              <span
                class="rounded-full bg-blue-500/90 px-3 py-1 text-xs font-bold text-white"
              >
                PROJECT {{ item.number }}
              </span>
              <span
                class="rounded-full border px-3 py-1 text-xs font-semibold"
                [class]="
                  item.status === 'in-development'
                    ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                    : 'border-blue-400/40 bg-slate-900/80 text-blue-200'
                "
              >
                {{ i18n.pick(item.statusLabel) }}
              </span>
            </div>
          </div>

          <!-- Modal Body -->
          <div class="space-y-6 p-6 sm:p-8">
            <div>
              <p class="text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                {{ i18n.pick(item.category) }}
              </p>
              <h3
                [id]="'modal-title-' + item.id"
                class="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white"
              >
                {{ i18n.pick(item.title) }}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {{ i18n.pick(item.description) }}
              </p>
            </div>

            <!-- Architecture Note -->
            <div
              class="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h4 class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().projects.architectureHeading }}
              </h4>
              <p class="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {{ i18n.pick(item.architectureNote) }}
              </p>
            </div>

            <!-- Key Features -->
            <div>
              <h4 class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().projects.keyFeatures }}
              </h4>
              <ul class="mt-3 grid gap-2 sm:grid-cols-2">
                @for (feat of i18n.pickList(item.features); track feat) {
                  <li
                    class="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      class="mt-0.5 h-4 w-4 shrink-0 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Under Development Features (honest breakdown for Cinema) -->
            @if (item.inDevelopmentFeatures; as wip) {
              <div
                class="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 dark:border-amber-400/25 dark:bg-amber-500/10"
              >
                <h4
                  class="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-700 uppercase dark:text-amber-300"
                >
                  <span class="h-2 w-2 rounded-full bg-amber-400"></span>
                  {{ i18n.t().projects.inDevelopmentHeading }}
                </h4>
                <ul class="mt-3 space-y-2">
                  @for (wipItem of i18n.pickList(wip); track wipItem) {
                    <li class="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-100">
                      <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"></span>
                      <span>{{ wipItem }}</span>
                    </li>
                  }
                </ul>
              </div>
            }

            <!-- Technologies -->
            <div>
              <h4 class="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {{ i18n.t().projects.techStackHeading }}
              </h4>
              <div class="mt-3 flex flex-wrap gap-2">
                @for (tech of item.technologies; track tech) {
                  <span
                    class="rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:border-blue-400/25 dark:text-blue-300"
                  >
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <!-- Footer Actions -->
            <div
              class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800"
            >
              <div class="flex flex-wrap items-center gap-3">
                @if (item.githubUrl) {
                  <a
                    [href]="item.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:opacity-95"
                  >
                    <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                    <span>{{ i18n.t().projects.viewGithub }}</span>
                  </a>
                } @else if (item.githubNote) {
                  <span
                    class="rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                  >
                    {{ i18n.pick(item.githubNote) }}
                  </span>
                }

                @if (item.liveDemoUrl) {
                  <a
                    [href]="item.liveDemoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
                  >
                    <span>{{ i18n.t().projects.liveDemo }}</span>
                  </a>
                }
              </div>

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
