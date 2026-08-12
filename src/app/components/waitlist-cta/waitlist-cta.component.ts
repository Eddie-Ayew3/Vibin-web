import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { WaitlistService } from '../../services/waitlist.service';

@Component({
  selector: 'app-waitlist-cta',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './waitlist-cta.component.html',
  styleUrl: './waitlist-cta.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WaitlistCtaComponent {
  private waitlist = new WaitlistService();

  email = signal('');
  loading = signal(false);
  done = signal(false);
  error = signal<string | null>(null);

  updateEmail(value: string): void {
    this.email.set(value);
    this.error.set(null);
  }

  submit(): void {
    const email = this.email().trim();
    if (!email) {
      this.error.set('Enter your email to join.');
      return;
    }
    if (!this.waitlist.isValidEmail(email)) {
      this.error.set('That doesn’t look like a valid email.');
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    this.waitlist.join(email).subscribe((res) => {
      this.loading.set(false);
      if (res.success) {
        this.done.set(true);
      } else {
        this.error.set(res.message);
      }
    });
  }
}