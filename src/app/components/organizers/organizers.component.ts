import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { ORGANIZER_CAPABILITIES } from '../../models/landing.models';

@Component({
  selector: 'app-organizers',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './organizers.component.html',
  styleUrl: './organizers.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganizersComponent {
  readonly capabilities = ORGANIZER_CAPABILITIES;
}