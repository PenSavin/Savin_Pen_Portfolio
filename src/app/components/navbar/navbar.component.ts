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
      class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200"
      [class]="
        isScrolled()
          ? 'border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070B16]/90'
          : 'border-transparent bg-transparent'
      "
    >
      <nav
        aria-label="Primary navigation"
        class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <!-- Brand PS Logo -->
        <a
          routerLink="/"
          fragment="home"
          (click)="navigateToSection($event, 'home')"
          class="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white"
          >
            PS
          </span>
          <span class="text-sm font-semibold text-slate-900 dark:text-white">
            Pen Savin
          </span>
        </a>

        <!-- Desktop Links -->
        <ul class="hidden items-center gap-6 lg:flex">
          @for (item of navItems; track item.id) {
            <li>
              <a
                [href]="'#' + item.id"
                (click)="navigateToSection($event, item.id)"
                class="text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                [class]="
                  activeSection() === item.id
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                "
              >
                {{ i18n.t().nav[item.labelKey] }}
              </a>
            </li>
          }
        </ul>

        <!-- Action Controls -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="i18n.toggleLanguage()"
            [attr.aria-label]="i18n.t().nav.switchLanguage"
            class="inline-flex h-8 items-center rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {{ i18n.lang() === 'en' ? 'EN / ខ្មែរ' : 'ខ្មែរ / EN' }}
          </button>

          <button
            type="button"
            (click)="themeService.toggleTheme()"
            [attr.aria-label]="i18n.t().nav.switchTheme"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700"
          >
            @if (themeService.theme() === 'dark') {
              <svg viewBox="0 0 24 24" class="h-4 w-4 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" class="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileOpen()"
            [attr.aria-label]="i18n.t().nav.toggleMenu"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:text-slate-300 lg:hidden"
          >
            @if (mobileOpen()) {
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            }
          </button>
        </div>
      </nav>

      @if (mobileOpen()) {
        <div
          class="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#070B16] lg:hidden"
        >
          <ul class="flex flex-col gap-1">
            @for (item of navItems; track item.id) {
              <li>
                <a
                  [href]="'#' + item.id"
                  (click)="navigateToSection($event, item.id)"
                  class="block rounded-lg px-3 py-2 text-sm font-medium transition"
                  [class]="
                    activeSection() === item.id
                      ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                  "
                >
                  {{ i18n.t().nav[item.labelKey] }}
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
    this.isScrolled.set(window.scrollY > 16);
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
