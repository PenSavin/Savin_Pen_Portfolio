import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { I18nService } from './core/services/i18n.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div
      class="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050816] dark:text-slate-100"
    >
      <div
        class="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60"
        aria-hidden="true"
      ></div>
      <div class="relative z-10 flex min-h-screen flex-col">
        <app-navbar />
        <main class="flex-1">
          <router-outlet />
        </main>
        <app-footer />
      </div>
    </div>
  `,
})
export class App {
  // Instantiate root services eagerly for theme & SEO metadata sync
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(I18nService);
}
