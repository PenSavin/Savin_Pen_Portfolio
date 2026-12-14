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
    <section
      id="contact"
      class="border-t border-slate-200/70 py-16 sm:py-20 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-5xl px-4 sm:px-6">
        <div appRevealOnScroll class="max-w-xl">
          <p class="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {{ i18n.t().contact.eyebrow }}
          </p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {{ i18n.t().contact.title }}
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {{ i18n.t().contact.subtitle }}
          </p>
        </div>

        <div class="mt-10 grid gap-8 lg:grid-cols-12">
          <!-- Direct Info -->
          <div appRevealOnScroll class="space-y-4 lg:col-span-5">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
              <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                {{ i18n.t().contact.emailLabel }}
              </p>
              <p class="mt-1 break-all font-mono text-sm font-medium text-slate-900 dark:text-white">
                {{ profile.emailPlaceholder }}
              </p>
              <button
                type="button"
                (click)="copyEmail()"
                class="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
              >
                {{ emailCopied() ? i18n.t().contact.copiedText : i18n.t().contact.copyEmailBtn }}
              </button>

              <div class="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().contact.locationLabel }}
                </p>
                <p class="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                  {{ i18n.t().contact.locationValue }}
                </p>
              </div>

              <div class="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {{ i18n.t().contact.socialLabel }}
                </p>
                <div class="mt-2.5 flex flex-wrap gap-2.5">
                  <a
                    [href]="profile.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    GitHub
                  </a>
                  <a
                    [href]="profile.linkedinUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    LinkedIn ({{ i18n.t().contact.emailPlaceholderBadge }})
                  </a>
                </div>
                <p class="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {{ i18n.t().contact.placeholderSocialNote }}
                </p>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div appRevealOnScroll class="lg:col-span-7">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/40">
              <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="space-y-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label for="contact-name" class="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {{ i18n.t().contact.nameLabel }}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      formControlName="name"
                      [placeholder]="i18n.t().contact.namePlaceholder"
                      class="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    @if (shouldShowError('name')) {
                      <p class="mt-1 text-xs text-rose-500">
                        {{
                          form.controls.name.hasError('required')
                            ? i18n.t().contact.errors.nameRequired
                            : i18n.t().contact.errors.nameMin
                        }}
                      </p>
                    }
                  </div>

                  <div>
                    <label for="contact-email" class="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {{ i18n.t().contact.emailInputLabel }}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      formControlName="email"
                      [placeholder]="i18n.t().contact.emailInputPlaceholder"
                      class="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    @if (shouldShowError('email')) {
                      <p class="mt-1 text-xs text-rose-500">
                        {{
                          form.controls.email.hasError('required')
                            ? i18n.t().contact.errors.emailRequired
                            : i18n.t().contact.errors.emailInvalid
                        }}
                      </p>
                    }
                  </div>
                </div>

                <div>
                  <label for="contact-subject" class="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {{ i18n.t().contact.subjectLabel }}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    formControlName="subject"
                    [placeholder]="i18n.t().contact.subjectPlaceholder"
                    class="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  @if (shouldShowError('subject')) {
                    <p class="mt-1 text-xs text-rose-500">
                      {{
                        form.controls.subject.hasError('required')
                          ? i18n.t().contact.errors.subjectRequired
                          : i18n.t().contact.errors.subjectMin
                      }}
                    </p>
                  }
                </div>

                <div>
                  <label for="contact-message" class="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {{ i18n.t().contact.messageLabel }}
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    formControlName="message"
                    [placeholder]="i18n.t().contact.messagePlaceholder"
                    class="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  ></textarea>
                  @if (shouldShowError('message')) {
                    <p class="mt-1 text-xs text-rose-500">
                      {{
                        form.controls.message.hasError('required')
                          ? i18n.t().contact.errors.messageRequired
                          : i18n.t().contact.errors.messageMin
                      }}
                    </p>
                  }
                </div>

                <button
                  type="submit"
                  class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {{ i18n.t().contact.submitBtn }}
                </button>
              </form>

              @if (validatedDraftReady()) {
                <div
                  role="status"
                  class="mt-5 rounded-xl border border-blue-500/30 bg-blue-500/5 p-4"
                >
                  <h4 class="text-xs font-bold text-blue-700 dark:text-blue-300">
                    {{ i18n.t().contact.noBackendNoticeTitle }}
                  </h4>
                  <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ i18n.t().contact.noBackendNoticeBody }}
                  </p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <a
                      [href]="mailtoHref()"
                      class="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
                    >
                      {{ i18n.t().contact.openMailClientBtn }}
                    </a>
                    <button
                      type="button"
                      (click)="copyDraft()"
                      class="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      {{ draftCopied() ? i18n.t().contact.draftCopied : i18n.t().contact.copyDraftBtn }}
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
