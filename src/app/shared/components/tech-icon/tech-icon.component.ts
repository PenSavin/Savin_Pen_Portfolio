import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  standalone: true,
  template: `
    @switch (iconKey()) {
      @case ('html5') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 3l1.6 15.6L12 21l6.4-2.4L20 3H4z" />
          <path d="M8.5 8h7l-.3 3.2H9l.3 3.3L12 15.4l2.7-.9.2-1.8" />
        </svg>
      }
      @case ('css3') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 3l1.6 15.6L12 21l6.4-2.4L20 3H4z" />
          <path d="M8 8h8l-.5 3.5H9.5m5.5 0l-.4 3.5L12 16l-2.6-1" />
        </svg>
      }
      @case ('javascript') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5a2 2 0 0 1-2 2 1.8 1.8 0 0 1-1.6-1" />
          <path d="M16.8 11.2A1.8 1.8 0 0 0 15 10c-1 0-1.8.6-1.8 1.5 0 2 3.8 1.2 3.8 3.4 0 1-.8 1.8-2 1.8a2 2 0 0 1-1.9-1.1" />
        </svg>
      }
      @case ('typescript') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h4.5m-2.25 0v6.5" />
          <path d="M17.2 11.5a1.8 1.8 0 0 0-1.7-1c-1 0-1.7.6-1.7 1.4 0 1.8 3.6 1.1 3.6 3.2 0 1-.8 1.8-1.9 1.8a2 2 0 0 1-1.8-1" />
        </svg>
      }
      @case ('angular') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2.5L3.5 5.8l1.4 11.4L12 21.5l7.1-4.3 1.4-11.4L12 2.5z" />
          <path d="M8.5 16L12 7l3.5 9M9.7 13.3h4.6" />
        </svg>
      }
      @case ('tailwind') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7.5 10.5c1-2.7 2.8-4 5.2-4 3.5 0 4 2.5 5.8 3 1.2.3 2.2-.1 3-1-.9 2.7-2.7 4-5.2 4-3.5 0-4-2.5-5.8-3-1.2-.3-2.2.1-3 1z" />
          <path d="M2.5 16.5c1-2.7 2.8-4 5.2-4 3.5 0 4 2.5 5.8 3 1.2.3 2.2-.1 3-1-.9 2.7-2.7 4-5.2 4-3.5 0-4-2.5-5.8-3-1.2-.3-2.2.1-3 1z" />
        </svg>
      }
      @case ('nodejs') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      }
      @case ('express') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 8h7M4 12h5m-5 4h7" />
          <path d="M13.5 9l6 6m0-6l-6 6" />
        </svg>
      }
      @case ('fastapi') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M13 6.5L8.5 13h3.5l-1 4.5L15.5 11H12l1-4.5z" />
        </svg>
      }
      @case ('dotnet') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M10.5 9.5a3 3 0 1 0 0 5" />
          <path d="M14.5 9v6m2.5-6v6m-3.5-4h4.5m-4.5 2h4.5" />
        </svg>
      }
      @case ('mysql') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
          <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
        </svg>
      }
      @case ('sqlite') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 4h11l3 3v13H5V4z" />
          <path d="M9 11h6m-6 4h4" />
        </svg>
      }
      @case ('sql') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 5h14M5 12h8M5 19h14" />
          <circle cx="17" cy="12" r="2" />
        </svg>
      }
      @case ('sql-server') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3m7.5-9v6M4.5 11.5v6c0 1.7 3.4 3 7.5 3 1.5 0 2.9-.2 4.1-.6M19.5 15v2.5" />
          <path d="M16.5 19.5h6m-3-3v6" />
        </svg>
      }
      @case ('mongodb') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2.5c-3.2 4.1-5.1 7-5.1 10.2a5.1 5.1 0 0 0 10.2 0C17.1 9.5 15.2 6.6 12 2.5z" />
          <path d="M12 8v12m0-5l-2.1-2.1M12 12l2-2" />
        </svg>
      }
      @case ('db-design') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="7" height="6" rx="1.5" />
          <rect x="14" y="4" width="7" height="6" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.5" />
          <path d="M6.5 10v2h11v-2M12 12v2" />
        </svg>
      }
      @case ('git') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.3A3.5 3.5 0 0 1 16 9.5v0M8.2 18h4.3A3.5 3.5 0 0 0 16 14.5v-4.3" />
        </svg>
      }
      @case ('github') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      }
      @case ('vscode') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M17.5 3.5L21 5.2v13.6l-3.5 1.7L9 13.5l-4.2 3.2L3 15.6l3.4-3.6L3 8.4l1.8-1.1L9 10.5l8.5-7z" />
          <path d="M17.5 3.5v17" />
        </svg>
      }
      @case ('postman') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-5.2 2.3-1.8 4.7 4.7-1.8 2.3-5.2z" />
        </svg>
      }
      @case ('rest-api') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" />
        </svg>
      }
      @case ('jwt') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="2.5" />
          <path d="M8 10V7a4 4 0 1 1 8 0v3" />
          <circle cx="12" cy="15" r="1.2" />
        </svg>
      }
      @case ('ai-api') {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
          <path d="M18.5 14.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1 1-2.2z" />
        </svg>
      }
      @default {
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
        </svg>
      }
    }
  `,
})
export class TechIconComponent {
  readonly iconKey = input.required<string>();
}
