import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../core/data/portfolio.data';
import { ProjectFilter, ProjectItem } from '../../core/models/portfolio.models';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { ProjectModalComponent } from '../project-modal/project-modal.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RevealOnScrollDirective, ProjectModalComponent],
  template: `
    <section
      id="projects"
      class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          appRevealOnScroll
          class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div class="max-w-xl">
            <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
              {{ i18n.t().projects.eyebrow }}
            </p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {{ i18n.t().projects.title }}
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {{ i18n.t().projects.subtitle }}
            </p>
          </div>

          <div
            class="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            @for (filter of filterOptions; track filter.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === filter.key"
                (click)="setFilter(filter.key)"
                class="rounded-lg px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                [class]="
                  activeFilter() === filter.key
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                "
              >
                {{ i18n.t().projects.filters[filter.labelKey] }}
              </button>
            }
          </div>
        </div>

        @if (filteredProjects().length === 0) {
          <div
            class="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400"
          >
            {{ i18n.t().projects.noMatches }}
          </div>
        } @else {
          <div class="mt-10 space-y-6">
            <!-- Flagship Project Card (AI DUBBER) -->
            @if (flagshipProject(); as flagship) {
              <article
                appRevealOnScroll
                class="overflow-hidden rounded-2xl border border-blue-500/35 bg-white transition hover:border-blue-500/60 dark:border-blue-500/30 dark:bg-slate-900/50"
              >
                <div class="grid items-center lg:grid-cols-12">
                  <div class="bg-slate-950 lg:col-span-6 lg:h-full">
                    <img
                      [src]="flagship.image"
                      [alt]="i18n.pick(flagship.imageAlt)"
                      loading="lazy"
                      class="h-full w-full object-cover"
                    />
                  </div>

                  <div class="p-6 sm:p-8 lg:col-span-6">
                    <div class="flex flex-wrap items-center gap-2 text-xs">
                      <span class="rounded-md bg-blue-600 px-2 py-0.5 font-semibold text-white">
                        {{ i18n.pick(flagship.statusLabel) }}
                      </span>
                      <span class="text-slate-500 dark:text-slate-400">
                        {{ i18n.pick(flagship.category) }}
                      </span>
                    </div>

                    <h3 class="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {{ i18n.pick(flagship.title) }}
                    </h3>

                    <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {{ i18n.pick(flagship.summary) }}
                    </p>

                    <div class="mt-4 flex flex-wrap gap-1.5">
                      @for (tech of flagship.technologies; track tech) {
                        <span
                          class="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        >
                          {{ tech }}
                        </span>
                      }
                    </div>

                    <div class="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        (click)="openModal(flagship)"
                        class="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        {{ i18n.t().projects.viewDetails }}
                      </button>

                      @if (flagship.githubUrl) {
                        <a
                          [href]="flagship.githubUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
                        >
                          GitHub
                        </a>
                      }
                    </div>
                  </div>
                </div>
              </article>
            }

            <!-- Remaining Project Cards -->
            @if (secondaryProjects().length > 0) {
              <div class="grid gap-6 md:grid-cols-2">
                @for (project of secondaryProjects(); track project.id) {
                  <article
                    appRevealOnScroll
                    class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/40"
                  >
                    <div class="aspect-[16/10] overflow-hidden bg-slate-950">
                      <img
                        [src]="project.image"
                        [alt]="i18n.pick(project.imageAlt)"
                        loading="lazy"
                        class="h-full w-full object-cover"
                      />
                    </div>

                    <div class="flex flex-1 flex-col p-6">
                      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="font-medium text-slate-500 dark:text-slate-400">
                          {{ i18n.pick(project.category) }}
                        </span>
                        <span
                          class="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                          [class]="
                            project.status === 'in-development'
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : 'bg-blue-500/10 text-blue-700 dark:text-blue-300'
                          "
                        >
                          {{ i18n.pick(project.statusLabel) }}
                        </span>
                      </div>

                      <h3 class="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
                        {{ i18n.pick(project.title) }}
                      </h3>

                      <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {{ i18n.pick(project.summary) }}
                      </p>

                      @if (project.inDevelopmentFeatures; as wip) {
                        <p class="mt-3 text-xs font-medium text-amber-700 dark:text-amber-300">
                          {{ i18n.t().projects.inDevelopmentHeading }}:
                          {{ i18n.pickList(wip).length }} items
                        </p>
                      }

                      <div class="mt-4 flex flex-wrap gap-1.5">
                        @for (tech of project.technologies; track tech) {
                          <span
                            class="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                          >
                            {{ tech }}
                          </span>
                        }
                      </div>

                      <div
                        class="mt-auto flex items-center justify-between border-t border-slate-200 pt-4 mt-5 dark:border-slate-800"
                      >
                        <button
                          type="button"
                          (click)="openModal(project)"
                          class="text-xs font-semibold text-blue-600 hover:underline focus:outline-none dark:text-blue-400"
                        >
                          {{ i18n.t().projects.viewDetails }}
                        </button>

                        @if (project.githubUrl) {
                          <a
                            [href]="project.githubUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                          >
                            GitHub →
                          </a>
                        } @else if (project.githubNote) {
                          <span class="text-[11px] text-slate-500 dark:text-slate-400">
                            {{ i18n.pick(project.githubNote) }}
                          </span>
                        }
                      </div>
                    </div>
                  </article>
                }
              </div>
            }
          </div>
        }
      </div>

      <app-project-modal [project]="selectedProject()" (close)="closeModal()" />
    </section>
  `,
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly activeFilter = signal<ProjectFilter>('all');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly filterOptions: Array<{
    key: ProjectFilter;
    labelKey: 'all' | 'frontend' | 'backend' | 'fullstack' | 'ai';
  }> = [
    { key: 'all', labelKey: 'all' },
    { key: 'frontend', labelKey: 'frontend' },
    { key: 'backend', labelKey: 'backend' },
    { key: 'fullstack', labelKey: 'fullstack' },
    { key: 'ai', labelKey: 'ai' },
  ];

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return PROJECTS.filter((p) => filter === 'all' || p.filters.includes(filter));
  });

  readonly flagshipProject = computed(() =>
    this.filteredProjects().find((p) => p.isFlagship) ?? null,
  );

  readonly secondaryProjects = computed(() =>
    this.filteredProjects().filter((p) => !p.isFlagship),
  );

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  openModal(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeModal(): void {
    this.selectedProject.set(null);
  }
}
