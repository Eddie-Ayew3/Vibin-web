import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOOTER_COLUMNS } from '../../models/landing.models';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  readonly columns = FOOTER_COLUMNS;
  readonly year = new Date().getFullYear();
  readonly socials = [
    { label: 'Instagram', href: '#', icon: '📸' },
    { label: 'X (Twitter)', href: '#', icon: '𝕏' },
    { label: 'TikTok', href: '#', icon: '🎵' },
  ];
}