import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { animate, stagger, utils } from 'animejs';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  /** Animated entrance targets (headline lines, subtitle, CTAs, mock). */
  private revealRefs = viewChildren<ElementRef<HTMLElement>>('reveal');
  /** Floating gradient orbs. */
  private orbRefs = viewChildren<ElementRef<HTMLElement>>('orb');
  /** Story-ring thumbnails in the phone mock. */
  private ringRefs = viewChildren<ElementRef<HTMLElement>>('ring');

  private reduceMotion = false;
  private orbAnims: ReturnType<typeof animate>[] = [];

  ngAfterViewInit(): void {
    this.reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.reduceMotion) {
      return; // CSS handles a gentle fade; nothing to drive.
    }

    this.animateEntrance();
    this.animateOrbs();
    this.animateRings();
  }

  ngOnDestroy(): void {
    this.orbAnims.forEach((a) => a.pause());
  }

  /** Staggered entrance: ease-out, ~700ms, 90ms stagger between items. */
  private animateEntrance(): void {
    const targets = this.revealRefs().map((r) => r.nativeElement);
    if (!targets.length) return;

    // Start hidden so there's no flash.
    utils.set(targets, { opacity: 0, translateY: 24 });

    animate(targets, {
      opacity: [0, 1],
      translateY: [24, 0],
      duration: 700,
      ease: 'outExpo',
      delay: stagger(90, { start: 120 }),
    });
  }

  /** Slow, looping orb drift — decorative ambient motion. */
  private animateOrbs(): void {
    const orbs = this.orbRefs().map((r) => r.nativeElement);
    orbs.forEach((orb, i) => {
      const a = animate(orb, {
        translateX: i % 2 === 0 ? [0, 26, -18, 0] : [0, -22, 20, 0],
        translateY: i % 2 === 0 ? [0, 18, -16, 0] : [0, -20, 16, 0],
        scale: [1, 1.08, 0.96, 1],
        duration: 14000 + i * 2200,
        easing: 'inOutSine',
        loop: true,
      });
      this.orbAnims.push(a);
    });
  }

  /** Subtle pop-in for the story ring thumbnails. */
  private animateRings(): void {
    const rings = this.ringRefs().map((r) => r.nativeElement);
    if (!rings.length) return;
    utils.set(rings, { opacity: 0, scale: 0.8 });
    animate(rings, {
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 600,
      ease: 'outBack',
      delay: stagger(70, { start: 700 }),
    });
  }
}