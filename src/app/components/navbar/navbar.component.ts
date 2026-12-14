import { CommonModule } from '@angular/common';
import {
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18nService } from '../../core/services/i18n.service';
import { ThemeService } from '../../core/services/theme.service';

interface NavItem {
  id: string;
  labelKey: 'home' | 'about' | 'skills' | 'projects' | 'education' | 'contact';
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      [class]="
        isScrolled()
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md shadow-sm dark:border-slate-800/80 dark:bg-[#050816]/85'
          : 'border-b border-transparent bg-transparent'
      "
    >
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <!-- Brand PS Logo -->
        <a
          routerLink="/"
          fragment="home"
          (click)="navigateToSection($event, 'home')"
          class="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-extrabold tracking-tight text-white shadow-md shadow-blue-500/25 transition-transform duration-200 group-hover:scale-105"
          >
            PS
          </span>
          <div class="hidden sm:block">
            <span class="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Pen Savin
            </span>
            <span class="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Full Stack Developer
            </span>
          </div>
        </a>

        <!-- Desktop Links -->
        <ul class="hidden items-center gap-1 lg:flex">
          @for (item of navItems; track item.id) {
            <li>
              <a
                [href]="'#' + item.id"
                (click)="navigateToSection($event, item.id)"
                class="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                [class]="
                  activeSection() === item.id
                    ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                "
              >
                {{ i18n.t().nav[item.labelKey] }}
              </a>
            </li>
          }
        </ul>

        <!-- Action Controls -->
        <div class="flex items-center gap-2">
          <!-- Language Toggle -->
          <button
            type="button"
            (click)="i18n.toggleLanguage()"
            [attr.aria-label]="i18n.t().nav.switchLanguage"
            class="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-2.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-blue-500/50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:text-blue-400"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-3.5 w-3.5 text-blue-500"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
            </svg>
            <span>{{ i18n.lang() === 'en' ? 'EN / ខ្មែរ' : 'ខ្មែរ / EN' }}</span>
          </button>

          <!-- Theme Toggle -->
          <button
            type="button"
            (click)="themeService.toggleTheme()"
            [attr.aria-label]="i18n.t().nav.switchTheme"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 shadow-xs transition hover:border-blue-500/50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:text-blue-400"
          >
            @if (themeService.theme() === 'dark') {
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4 text-amber-400"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                />
              </svg>
            } @else {
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4 text-blue-600"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileOpen()"
            [attr.aria-label]="i18n.t().nav.toggleMenu"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-blue-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 lg:hidden"
          >
            @if (mobileOpen()) {
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            }
          </button>
        </div>
      </nav>

      <!-- Mobile Navigation Drawer -->
      @if (mobileOpen()) {
        <div
          class="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#050816]/95 lg:hidden"
        >
          <ul class="flex flex-col gap-1">
            @for (item of navItems; track item.id) {
              <li>
                <a
                  [href]="'#' + item.id"
                  (click)="navigateToSection($event, item.id)"
                  class="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition"
                  [class]="
                    activeSection() === item.id
                      ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  "
                >
                  <span>{{ i18n.t().nav[item.labelKey] }}</span>
                </a>
              </li>
            }
          </ul>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly i18n = inject(I18nService);
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  readonly isScrolled = signal(false);
  readonly mobileOpen = signal(false);
  readonly activeSection = signal<string>('home');

  readonly navItems: NavItem[] = [
    { id: 'home', labelKey: 'home' },
    { id: 'about', labelKey: 'about' },
    { id: 'skills', labelKey: 'skills' },
    { id: 'projects', labelKey: 'projects' },
    { id: 'education', labelKey: 'education' },
    { id: 'contact', labelKey: 'contact' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 18);
    this.updateActiveSection();
  }

  toggleMobileMenu(): void {
    this.mobileOpen.update((open) => !open);
  }

  navigateToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.activeSection.set(sectionId);

    const scrollTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (this.router.url.split('#')[0] !== '/') {
      this.router.navigate(['/'], { fragment: sectionId }).then(() => {
        setTimeout(scrollTarget, 80);
      });
    } else {
      scrollTarget();
    }
  }

  private updateActiveSection(): void {
    const offset = 140;
    for (let i = this.navItems.length - 1; i >= 0; i--) {
      const id = this.navItems[i].id;
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          this.activeSection.set(id);
          return;
        }
      }
    }
    this.activeSection.set('home');
  }
}
