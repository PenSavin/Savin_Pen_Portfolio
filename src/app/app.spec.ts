import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ContactComponent } from './components/contact/contact.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { I18nService } from './core/services/i18n.service';
import { ThemeService } from './core/services/theme.service';

describe('Pen Savin Portfolio', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App, ProjectsComponent, ContactComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('creates the root App component', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('toggles language between English and Khmer', () => {
    const i18n = TestBed.inject(I18nService);
    expect(i18n.lang()).toBe('en');
    expect(i18n.t().hero.heading).toContain("Hi, I'm Pen Savin.");

    i18n.toggleLanguage();
    expect(i18n.lang()).toBe('km');
    expect(i18n.t().hero.heading).toContain('ប៉ែន សាវិន្ទ');
  });

  it('toggles theme between dark and light mode', () => {
    const theme = TestBed.inject(ThemeService);
    expect(theme.theme()).toBe('dark');

    theme.toggleTheme();
    expect(theme.theme()).toBe('light');

    theme.toggleTheme();
    expect(theme.theme()).toBe('dark');
  });

  it('filters projects accurately by category', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const comp = fixture.componentInstance;
    expect(comp.filteredProjects().length).toBe(3);

    comp.setFilter('ai');
    expect(comp.filteredProjects().length).toBe(1);
    expect(comp.filteredProjects()[0].id).toBe('ai-dubber');

    comp.setFilter('all');
    expect(comp.filteredProjects().length).toBe(3);
  });

  it('validates contact form inputs before preparing draft', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const comp = fixture.componentInstance;

    comp.onSubmit();
    expect(comp.form.invalid).toBe(true);
    expect(comp.validatedDraftReady()).toBe(false);

    comp.form.setValue({
      name: 'Tester',
      email: 'tester@example.com',
      subject: 'Internship Inquiry',
      message: 'Interested in collaborating on an Angular project.',
    });
    comp.onSubmit();
    expect(comp.form.valid).toBe(true);
    expect(comp.validatedDraftReady()).toBe(true);
  });
});
