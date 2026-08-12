import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { animate, stagger, utils } from 'animejs';

interface StoryThumb {
  label: string;
  live: boolean;
  grad: string;
  count: number;
}

@Component({
  selector: 'app-live-feed-showcase',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './live-feed-showcase.component.html',
  styleUrl: './live-feed-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LiveFeedShowcaseComponent implements AfterViewInit, OnDestroy {
  private thumbRefs = viewChildren<ElementRef<HTMLElement>>('thumb');
  private reduceMotion = false;
  private thumbAnim?: ReturnType<typeof animate>;

  readonly stories: StoryThumb[] = [
    { label: 'Afrochella Night', live: true, grad: 'linear-gradient(135deg,#ec4899,#7c3aed)', count: 234 },
    { label: 'Labadi Sunset', live: true, grad: 'linear-gradient(135deg,#f59e0b,#ec4899)', count: 88 },
    { label: 'Jamestown Jazz', live: false, grad: 'linear-gradient(135deg,#06b6d4,#7c3aed)', count: 51 },
    { label: 'Osu Food Fest', live: true, grad: 'linear-gradient(135deg,#10b981,#06b6d4)', count: 162 },
    { label: 'Ringway Art Walk', live: false, grad: 'linear-gradient(135deg,#a78bfa,#f472b6)', count: 39 },
  ];

  ngAfterViewInit(): void {
    this.reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reduceMotion) return;
    this.animateThumbs();
  }

  ngOnDestroy(): void {
    this.thumbAnim?.pause();
  }

  /** Staggered pop-in for the story thumbnails when section is revealed. */
  private animateThumbs(): void {
    const thumbs = this.thumbRefs().map((r) => r.nativeElement);
    if (!thumbs.length) return;
    utils.set(thumbs, { opacity: 0, scale: 0.85, translateY: 16 });
    this.thumbAnim = animate(thumbs, {
      opacity: [0, 1],
      scale: [0.85, 1],
      translateY: [16, 0],
      duration: 600,
      ease: 'outBack',
      delay: stagger(80, { start: 400 }),
      autoplay: false,
    });
    // Play once the section becomes visible via IntersectionObserver on host.
    const host = (this.thumbRefs()[0]?.nativeElement.closest('.live') as HTMLElement) ?? null;
    if (host && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              this.thumbAnim?.play();
              io.disconnect();
            }
          }
        },
        { threshold: 0.2 }
      );
      io.observe(host);
      this._io = io;
    } else {
      this.thumbAnim?.play();
    }
  }

  private _io?: IntersectionObserver;
}