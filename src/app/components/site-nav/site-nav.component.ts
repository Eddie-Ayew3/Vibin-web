import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface NavLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-site-nav',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-nav.component.html',
  styleUrl: './site-nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteNavComponent implements OnDestroy {
  /** Whether the page has scrolled enough to intensify the blur/bg. */
  scrolled = signal<boolean>(false);
  /** Mobile menu open state. */
  menuOpen = signal<boolean>(false);

  readonly links: NavLink[] = [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Live Feed', href: '/#live-feed' },
    { label: 'Features', href: '/#features' },
    { label: 'Organizers', href: '/#organizers' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  ngOnDestroy(): void {
    // HostListener is auto-removed; nothing else to clean up.
  }
}