import {
  AfterViewInit,
  ChangeDetectorRef,
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  inject,
  input,
} from '@angular/core';

/**
 * ScrollReveal — adds a `reveal-visible` class when the host enters the
 * viewport, triggering a CSS-driven fade + translateY (see styles.scss).
 *
 * Why CSS transitions and not anime.js here: scroll reveals are
 * *predetermined* motion that should stay smooth even while the page is busy
 * loading. CSS transitions run off the main thread and never drop frames under
 * load — the right tool for the job. anime.js is reserved for the hero
 * entrance, orb drift, and micro-interactions where JS control adds value.
 *
 * Respects `prefers-reduced-motion`: when reduced motion is requested the
 * global styles neutralise the transforms, and this directive flips to visible
 * immediately so content is never trapped off-screen.
 *
 * Usage:
 * ```html
 * <section appScrollReveal>...</section>
 * <div appScrollReveal [revealStagger]="true">...</div>
 * ```
 */
@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements AfterViewInit, OnDestroy, OnInit {
  /** When true, also applies the `reveal-stagger` class so children animate in
   *  with nth-child delays (see styles.scss). */
  revealStagger = input<boolean>(false);

  /** Reveal once and stop observing (default true). Re-animating on every
   *  scroll-by is an interface fighting its reader. */
  once = input<boolean>(true);

  /** How much of the element must be visible before revealing (0–1). */
  threshold = input<number>(0.15);

  /** Root margin tweak — reveal slightly before fully in view. */
  rootMargin = input<string>('0px 0px -8% 0px');

  private host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private visible = false;

  ngOnInit(): void {
    // Start hidden so there's no flash before the observer fires.
    const el = this.host.nativeElement;
    el.classList.add('reveal-hidden');
    if (this.revealStagger()) {
      el.classList.add('reveal-stagger');
    }
  }

  ngAfterViewInit(): void {
    // Reduced-motion: skip the observer entirely, show now.
    if (this.matchReduceMotion()) {
      this.markVisible();
      return;
    }

    // IntersectionObserver may be unavailable (very old browsers / SSR).
    if (typeof IntersectionObserver === 'undefined') {
      this.markVisible();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => this.handleEntries(entries),
      {
        threshold: this.threshold(),
        rootMargin: this.rootMargin(),
      }
    );
    this.observer.observe(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  private handleEntries(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        this.markVisible();
        if (this.once() && this.observer) {
          this.observer.unobserve(entry.target);
        }
      } else if (!this.once() && this.visible) {
        this.host.nativeElement.classList.remove('reveal-visible');
        this.visible = false;
      }
    }
  }

  private markVisible(): void {
    if (this.visible) return;
    this.host.nativeElement.classList.remove('reveal-hidden');
    this.host.nativeElement.classList.add('reveal-visible');
    this.visible = true;
  }

  private matchReduceMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}