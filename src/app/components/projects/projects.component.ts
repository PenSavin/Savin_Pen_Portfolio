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
    <section id="projects" class="py-20 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Header & Filter Bar -->
        <div
          appRevealOnScroll
          class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div class="max-w-2xl">
            <span
              class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400"
            >
              <span class="h-px w-6 bg-blue-500"></span>
              {{ i18n.t().projects.eyebrow }}
            </span>
            <h2
              class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            >
              {{ i18n.t().projects.title }}
            </h2>
            <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {{ i18n.t().projects.subtitle }}
            </p>
          </div>

          <!-- Filter Tabs -->
          <div
            class="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            @for (filter of filterOptions; track filter.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === filter.key"
                (click)="setFilter(filter.key)"
                class="rounded-xl px-4 py-2 text-xs font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
                [class]="
                  activeFilter() === filter.key
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/25'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400'
                "
              >
                {{ i18n.t().projects.filters[filter.labelKey] }}
              </button>
            }
          </div>
        </div>

        <!-- Projects Showcase -->
        @if (filteredProjects().length === 0) {
          <div
            class="mt-12 rounded-3xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400"
          >
            {{ i18n.t().projects.noMatches }}
          </div>
        } @else {
          <div class="mt-12 space-y-8">
            <!-- Flagship Project Card (AI DUBBER) -->
            @if (flagshipProject(); as flagship) {
              <article
                appRevealOnScroll
                class="group relative overflow-hidden rounded-3xl border border-blue-500/35 bg-white shadow-xl shadow-blue-500/5 transition duration-300 hover:border-blue-500/70 dark:border-blue-500/30 dark:bg-[#0B1124]/90 dark:shadow-blue-950/30"
              >
                <div
                  class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/15 to-violet-500/15 blur-3xl"
                  aria-hidden="true"
                ></div>

                <div class="grid items-center gap-0 lg:grid-cols-12">
                  <!-- Visual Preview -->
                  <div class="relative overflow-hidden bg-slate-950 lg:col-span-6 lg:h-full">
                    <img
                      [src]="flagship.image"
                      [alt]="i18n.pick(flagship.imageAlt)"
                      loading="lazy"
                      class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      class="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1 text-xs font-bold text-white shadow-lg"
                    >
                      <span class="h-1.5 w-1.5 rounded-full bg-white"></span>
                      <span>{{ i18n.pick(flagship.statusLabel) }}</span>
                    </div>
                  </div>

                  <!-- Content -->
                  <div class="relative p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div class="flex flex-wrap items-center gap-2.5">
                      <span class="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                        PROJECT {{ flagship.number }}
                      </span>
                      <span class="text-slate-400">•</span>
                      <span class="text-xs font-semibold text-violet-600 dark:text-violet-400">
                        {{ i18n.pick(flagship.category) }}
                      </span>
                    </div>

                    <h3
                      class="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
                    >
                      {{ i18n.pick(flagship.title) }}
                    </h3>

                    <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {{ i18n.pick(flagship.summary) }}
                    </p>

                    <!-- Key Features -->
                    <ul class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      @for (feat of i18n.pickList(flagship.features); track feat) {
                        <li class="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                          <svg
                            viewBox="0 0 24 24"
                            class="h-4 w-4 shrink-0 text-blue-500"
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

                    <!-- Tech Stack -->
                    <div class="mt-6 flex flex-wrap gap-2">
                      @for (tech of flagship.technologies; track tech) {
                        <span
                          class="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700 dark:border-blue-400/20 dark:text-blue-300"
                        >
                          {{ tech }}
                        </span>
                      }
                    </div>

                    <!-- Actions -->
                    <div class="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        (click)="openModal(flagship)"
                        class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <span>{{ i18n.t().projects.viewDetails }}</span>
                      </button>

                      @if (flagship.githubUrl) {
                        <a
                          [href]="flagship.githubUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
                        >
                          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                            />
                          </svg>
                          <span>GitHub</span>
                        </a>
                      }
                    </div>
                  </div>
                </div>
              </article>
            }

            <!-- Remaining Project Cards Grid -->
            @if (secondaryProjects().length > 0) {
              <div class="grid gap-8 lg:grid-cols-2">
                @for (project of secondaryProjects(); track project.id; let idx = $index) {
                  <article
                    appRevealOnScroll
                    [revealDelay]="idx * 90"
                    class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl dark:border-slate-800/90 dark:bg-[#0B1124]/85"
                  >
                    <!-- Preview Image -->
                    <div class="relative aspect-[16/10] overflow-hidden bg-slate-950">
                      <img
                        [src]="project.image"
                        [alt]="i18n.pick(project.imageAlt)"
                        loading="lazy"
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div class="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                        <span
                          class="rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md"
                          [class]="
                            project.status === 'in-development'
                              ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                              : 'border-blue-400/40 bg-slate-900/80 text-blue-200'
                          "
                        >
                          {{ i18n.pick(project.statusLabel) }}
                        </span>
                      </div>
                    </div>

                    <!-- Card Body -->
                    <div class="flex flex-1 flex-col p-6 sm:p-7">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                          PROJECT {{ project.number }}
                        </span>
                        <span class="text-slate-400">•</span>
                        <span class="text-xs font-semibold text-violet-600 dark:text-violet-400">
                          {{ i18n.pick(project.category) }}
                        </span>
                      </div>

                      <h3 class="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                        {{ i18n.pick(project.title) }}
                      </h3>

                      <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {{ i18n.pick(project.summary) }}
                      </p>

                      <!-- Completed Features -->
                      <ul class="mt-4 space-y-1.5">
                        @for (feat of i18n.pickList(project.features); track feat) {
                          <li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                            <svg
                              viewBox="0 0 24 24"
                              class="h-3.5 w-3.5 shrink-0 text-blue-500"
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

                      <!-- Under Development Callout -->
                      @if (project.inDevelopmentFeatures; as wip) {
                        <div
                          class="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 dark:border-amber-400/25 dark:bg-amber-500/10"
                        >
                          <p
                            class="text-[11px] font-bold tracking-wider text-amber-700 uppercase dark:text-amber-300"
                          >
                            {{ i18n.t().projects.inDevelopmentHeading }}
                          </p>
                          <ul class="mt-1.5 space-y-1">
                            @for (wipItem of i18n.pickList(wip); track wipItem) {
                              <li class="flex items-start gap-2 text-xs text-amber-900 dark:text-amber-100">
                                <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"></span>
                                <span>{{ wipItem }}</span>
                              </li>
                            }
                          </ul>
                        </div>
                      }

                      <!-- Tech Badges -->
                      <div class="mt-5 flex flex-wrap gap-1.5">
                        @for (tech of project.technologies; track tech) {
                          <span
                            class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                          >
                            {{ tech }}
                          </span>
                        }
                      </div>

                      <!-- Card Footer Actions -->
                      <div
                        class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 mt-6 dark:border-slate-800"
                      >
                        <button
                          type="button"
                          (click)="openModal(project)"
                          class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/10 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500 dark:hover:text-white"
                        >
                          <span>{{ i18n.t().projects.viewDetails }}</span>
                        </button>

                        @if (project.githubUrl) {
                          <a
                            [href]="project.githubUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                          >
                            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                              />
                            </svg>
                            <span>GitHub</span>
                          </a>
                        } @else if (project.githubNote) {
                          <span class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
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
