import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteNavComponent } from '../../components/site-nav/site-nav.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { HowItWorksComponent } from '../../components/how-it-works/how-it-works.component';
import { LiveFeedShowcaseComponent } from '../../components/live-feed-showcase/live-feed-showcase.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { OrganizersComponent } from '../../components/organizers/organizers.component';
import { WaitlistCtaComponent } from '../../components/waitlist-cta/waitlist-cta.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    SiteNavComponent,
    HeroComponent,
    HowItWorksComponent,
    LiveFeedShowcaseComponent,
    FeaturesComponent,
    OrganizersComponent,
    WaitlistCtaComponent,
    SiteFooterComponent,
  ],
  template: `
    <app-site-nav />
    <main>
      <app-hero />
      <app-how-it-works />
      <app-live-feed-showcase />
      <app-features />
      <app-organizers />
      <app-waitlist-cta />
    </main>
    <app-site-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPageComponent {}