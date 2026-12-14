import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PERSONAL_PROFILE } from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RevealOnScrollDirective],
  template: `
    <section id="contact" class="py-20 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div appRevealOnScroll class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-600 uppercase dark:text-blue-400"
          >
            <span class="h-px w-6 bg-blue-500"></span>
            {{ i18n.t().contact.eyebrow }}
          </span>
          <h2
            class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {{ i18n.t().contact.title }}
          </h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {{ i18n.t().contact.subtitle }}
          </p>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-12">
          <!-- Left: Direct Contact Channels -->
          <div appRevealOnScroll [revealDelay]="60" class="space-y-5 lg:col-span-5">
            <div
              class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                {{ i18n.t().contact.directInfoTitle }}
              </h3>

              <!-- Email + Copy Button -->
              <div
                class="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {{ i18n.t().contact.emailLabel }}
                  </span>
                  <span
                    class="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  >
                    {{ i18n.t().contact.emailPlaceholderBadge }}
                  </span>
                </div>
                <p class="mt-1.5 break-all font-mono text-sm font-semibold text-slate-900 dark:text-white">
                  {{ profile.emailPlaceholder }}
                </p>
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-300"
                >
                  @if (emailCopied()) {
                    <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{{ i18n.t().contact.copiedText }}</span>
                  } @else {
                    <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>{{ i18n.t().contact.copyEmailBtn }}</span>
                  }
                </button>
              </div>

              <!-- Location -->
              <div
                class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <span class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().contact.locationLabel }}
                </span>
                <p class="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {{ i18n.t().contact.locationValue }}
                </p>
              </div>

              <!-- Social Links -->
              <div class="mt-5">
                <span class="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {{ i18n.t().contact.socialLabel }}
                </span>
                <div class="mt-3 flex flex-wrap gap-3">
                  <a
                    [href]="profile.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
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

                  <a
                    [href]="profile.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    <svg viewBox="0 0 24 24" class="h-4 w-4 text-blue-500" fill="currentColor" aria-hidden="true">
                      <path
                        d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                      />
                    </svg>
                    <span>LinkedIn ({{ i18n.t().contact.emailPlaceholderBadge }})</span>
                  </a>
                </div>
                <p class="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {{ i18n.t().contact.placeholderSocialNote }}
                </p>
              </div>
            </div>
          </div>

          <!-- Right: Validated Contact Form -->
          <div appRevealOnScroll [revealDelay]="120" class="lg:col-span-7">
            <div
              class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                {{ i18n.t().contact.formTitle }}
              </h3>

              <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="mt-6 space-y-5">
                <div class="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      for="contact-name"
                      class="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                    >
                      {{ i18n.t().contact.nameLabel }}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      formControlName="name"
                      [placeholder]="i18n.t().contact.namePlaceholder"
                      class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400 dark:focus:bg-slate-950"
                    />
                    @if (shouldShowError('name')) {
                      <p class="mt-1.5 text-xs font-medium text-rose-500">
                        @if (form.controls.name.hasError('required')) {
                          {{ i18n.t().contact.errors.nameRequired }}
                        } @else {
                          {{ i18n.t().contact.errors.nameMin }}
                        }
                      </p>
                    }
                  </div>

                  <div>
                    <label
                      for="contact-email"
                      class="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                    >
                      {{ i18n.t().contact.emailInputLabel }}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      formControlName="email"
                      [placeholder]="i18n.t().contact.emailInputPlaceholder"
                      class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400 dark:focus:bg-slate-950"
                    />
                    @if (shouldShowError('email')) {
                      <p class="mt-1.5 text-xs font-medium text-rose-500">
                        @if (form.controls.email.hasError('required')) {
                          {{ i18n.t().contact.errors.emailRequired }}
                        } @else {
                          {{ i18n.t().contact.errors.emailInvalid }}
                        }
                      </p>
                    }
                  </div>
                </div>

                <div>
                  <label
                    for="contact-subject"
                    class="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    {{ i18n.t().contact.subjectLabel }}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    formControlName="subject"
                    [placeholder]="i18n.t().contact.subjectPlaceholder"
                    class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400 dark:focus:bg-slate-950"
                  />
                  @if (shouldShowError('subject')) {
                    <p class="mt-1.5 text-xs font-medium text-rose-500">
                      @if (form.controls.subject.hasError('required')) {
                        {{ i18n.t().contact.errors.subjectRequired }}
                      } @else {
                        {{ i18n.t().contact.errors.subjectMin }}
                      }
                    </p>
                  }
                </div>

                <div>
                  <label
                    for="contact-message"
                    class="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    {{ i18n.t().contact.messageLabel }}
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    formControlName="message"
                    [placeholder]="i18n.t().contact.messagePlaceholder"
                    class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-blue-400 dark:focus:bg-slate-950"
                  ></textarea>
                  @if (shouldShowError('message')) {
                    <p class="mt-1.5 text-xs font-medium text-rose-500">
                      @if (form.controls.message.hasError('required')) {
                        {{ i18n.t().contact.errors.messageRequired }}
                      } @else {
                        {{ i18n.t().contact.errors.messageMin }}
                      }
                    </p>
                  }
                </div>

                <button
                  type="submit"
                  class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-auto"
                >
                  <span>{{ i18n.t().contact.submitBtn }}</span>
                </button>
              </form>

              <!-- Honest Notice: No Backend Configured -->
              @if (validatedDraftReady()) {
                <div
                  role="status"
                  class="mt-6 rounded-2xl border border-blue-500/35 bg-blue-500/10 p-4 dark:border-blue-400/30 dark:bg-blue-500/10"
                >
                  <h4 class="text-sm font-bold text-blue-800 dark:text-blue-200">
                    {{ i18n.t().contact.noBackendNoticeTitle }}
                  </h4>
                  <p class="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {{ i18n.t().contact.noBackendNoticeBody }}
                  </p>
                  <div class="mt-4 flex flex-wrap gap-2.5">
                    <a
                      [href]="mailtoHref()"
                      class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                    >
                      <span>{{ i18n.t().contact.openMailClientBtn }}</span>
                    </a>
                    <button
                      type="button"
                      (click)="copyDraft()"
                      class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <span>
                        {{
                          draftCopied()
                            ? i18n.t().contact.draftCopied
                            : i18n.t().contact.copyDraftBtn
                        }}
                      </span>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly i18n = inject(I18nService);
  private readonly fb = inject(FormBuilder);
  readonly profile = PERSONAL_PROFILE;

  readonly emailCopied = signal(false);
  readonly draftCopied = signal(false);
  readonly submitted = signal(false);
  readonly validatedDraftReady = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  shouldShowError(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.validatedDraftReady.set(false);
      return;
    }
    this.validatedDraftReady.set(true);
  }

  mailtoHref(): string {
    const { name, email, subject, message } = this.form.getRawValue();
    const body = `From: ${name} (${email})\n\n${message}`;
    return `mailto:${this.profile.emailPlaceholder}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  async copyEmail(): Promise<void> {
    await this.copyToClipboard(this.profile.emailPlaceholder);
    this.emailCopied.set(true);
    setTimeout(() => this.emailCopied.set(false), 2200);
  }

  async copyDraft(): Promise<void> {
    const { name, email, subject, message } = this.form.getRawValue();
    const draft = `To: ${this.profile.emailPlaceholder}\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${message}`;
    await this.copyToClipboard(draft);
    this.draftCopied.set(true);
    setTimeout(() => this.draftCopied.set(false), 2200);
  }

  private async copyToClipboard(text: string): Promise<void> {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
      // Fallback below
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}
