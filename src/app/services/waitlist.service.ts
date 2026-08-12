import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { WaitlistResult } from '../models/waitlist.models';

/**
 * WaitlistService — the single, typed interface for joining the Vibin waitlist.
 *
 * Today this is a **simulated** service: it returns a canned success response
 * after a short delay to mimic network latency. It is intentionally structured
 * so a real `HttpClient` call can be dropped in later without touching any
 * component that consumes it — swap the body of {@link join} for an
 * `http.post<WaitlistResult>(...)` and the rest of the app keeps working.
 *
 * @example
 * ```ts
 * this.waitlist.join('me@example.com').subscribe({
 *   next: (res) => this.onResult(res),
 *   error: (err) => this.onError(err),
 * });
 * ```
 */
@Injectable({ providedIn: 'root' })
export class WaitlistService {
  /** Simulated network latency in ms. */
  private readonly latencyMs = 800;

  /**
   * Submit an email to the waitlist.
   *
   * @param email The email address to register. Callers are expected to
   *   validate format before calling; this method still trims and rejects
   *   empty values defensively.
   * @returns An observable emitting a single {@link WaitlistResult}.
   *   When wired to a real API, replace the `of(...)` with
   *   `this.http.post<WaitlistResult>('/api/waitlist', { email })`.
   */
  join(email: string): Observable<WaitlistResult> {
    const normalized = email.trim().toLowerCase();

    // Defensive guard — components validate too, but never trust the caller.
    if (!normalized || !this.isValidEmail(normalized)) {
      return of({
        success: false,
        message: 'Please enter a valid email address.',
      }).pipe(delay(this.latencyMs));
    }

    // Simulated success. A real backend would dedupe and confirm here.
    return of({
      success: true,
      message: "You're on the list! We'll hit you up the moment Vibin lands in Accra. 🚀",
    }).pipe(delay(this.latencyMs));
  }

  /**
   * Lightweight RFC-5322-ish email validation. Good enough for client-side
   * feedback; a real backend must always re-validate.
   */
  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }
}