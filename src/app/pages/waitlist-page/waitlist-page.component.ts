import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { WaitlistService } from '../../services/waitlist.service';
import { WaitlistStatus } from '../../models/waitlist.models';
import { WAITLIST_BENEFITS } from '../../models/landing.models';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-waitlist-page',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './waitlist-page.component.html',
  styleUrl: './waitlist-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WaitlistPageComponent implements OnDestroy {
  private waitlist: WaitlistService;

  email = signal('');
  status = signal<WaitlistStatus>('idle');
  message = signal<string | null>(null);

  readonly benefits = WAITLIST_BENEFITS;
  private sub?: Subscription;

  constructor() {
    // Inject via constructor to keep it explicit on a page component.
    this.waitlist = new WaitlistService();
  }

  updateEmail(value: string): void {
    this.email.set(value);
    if (this.status() === 'error') {
      this.status.set('idle');
      this.message.set(null);
    }
  }

  submit(): void {
    const email = this.email().trim();
    if (!email) {
      this.status.set('error');
      this.message.set('Enter your email to join.');
      return;
    }
    if (!this.waitlist.isValidEmail(email)) {
      this.status.set('error');
      this.message.set('That doesn’t look like a valid email.');
      return;
    }

    this.status.set('loading');
    this.message.set(null);
    this.sub?.unsubscribe();
    this.sub = this.waitlist.join(email).subscribe({
      next: (res) => {
        if (res.success) {
          this.status.set('success');
          this.message.set(res.message);
        } else {
          this.status.set('error');
          this.message.set(res.message);
        }
      },
      error: () => {
        this.status.set('error');
        this.message.set('Something went wrong. Please try again.');
      },
    });
  }

  reset(): void {
    this.email.set('');
    this.status.set('idle');
    this.message.set(null);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}