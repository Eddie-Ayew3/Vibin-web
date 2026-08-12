/**
 * Content models for the Vibin marketing landing site.
 * All copy is static — no backend. Edit these to update the site.
 */

/** A single step in the "How it works" section. */
export interface HowStep {
  /** 1-based number rendered in the card. */
  number: number;
  /** Emoji glyph used as the icon. */
  emoji: string;
  /** Short step title. */
  title: string;
  /** One-sentence description. */
  description: string;
}

/** A feature card in the Features grid. */
export interface Feature {
  /** Emoji glyph used as the icon. */
  emoji: string;
  /** Feature name. */
  title: string;
  /** Short benefit-driven description. */
  description: string;
}

/** A benefit bullet shown on the waitlist page / CTA band. */
export interface WaitlistBenefit {
  /** Emoji glyph. */
  emoji: string;
  /** Short benefit label. */
  label: string;
}

/** An organizer capability in the "For organizers" section. */
export interface OrganizerCapability {
  emoji: string;
  title: string;
  description: string;
}

/** A footer link column. */
export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

/* ------------------------------------------------------------------ */
/* Static content                                                      */
/* ------------------------------------------------------------------ */

export const HOW_STEPS: HowStep[] = [
  {
    number: 1,
    emoji: '🏷️',
    title: 'Events drop with a hashtag',
    description:
      'Every event gets a unique hashtag — #AfrochellaNight, #LabadiSunset — minted the moment it’s created.',
  },
  {
    number: 2,
    emoji: '📸',
    title: 'Checked-in attendees post',
    description:
      'People who actually checked in tag the event hashtag with their photos and clips. No drive-by reposts.',
  },
  {
    number: 3,
    emoji: '⚡',
    title: 'Vibin auto-aggregates the story',
    description:
      'We pull every tagged post into one live story feed — verified, sorted, and stitched in real time.',
  },
  {
    number: 4,
    emoji: '👀',
    title: 'You watch the vibe, then decide',
    description:
      'See the energy before you commit. If it’s moving, you go. If it’s not, you save your night.',
  },
];

export const FEATURES: Feature[] = [
  {
    emoji: '🔴',
    title: 'Live Feed stories',
    description:
      'Snapchat-style stories auto-built from checked-in attendees. Watch the vibe happen in real time.',
  },
  {
    emoji: '🗺️',
    title: 'Discover with live pins',
    description:
      'A map of Accra with live pins showing events happening right now and how packed they are.',
  },
  {
    emoji: '💳',
    title: 'Tickets — MoMo + cards',
    description:
      'Pay with MTN MoMo, Vodafone Cash, or card. Get a QR ticket in seconds. No printing, no stress.',
  },
  {
    emoji: '✅',
    title: 'Check-in (QR + geo)',
    description:
      'Scan to check in, or auto-check-in when you’re within range. Only verified attendees feed the story.',
  },
  {
    emoji: '👥',
    title: 'Social vibe graph',
    description:
      'Follow organizers, see which friends are going, and never show up somewhere your circle isn’t.',
  },
  {
    emoji: '🔥',
    title: '“Hot tonight” feed',
    description:
      'A personalized feed that learns your taste — afrobeats, art, food, nightlife — and surfaces what’s heating up.',
  },
];

export const ORGANIZER_CAPABILITIES: OrganizerCapability[] = [
  {
    emoji: '🎟️',
    title: 'Create events & tickets',
    description: 'Drop an event, set tiers, and sell tickets in minutes — free or paid.',
  },
  {
    emoji: '#️⃣',
    title: 'Mint your hashtag',
    description: 'Every event gets a unique hashtag that powers its live story feed.',
  },
  {
    emoji: '📱',
    title: 'Scan QR check-in',
    description: 'Check people in fast with the built-in QR scanner and geo-verification.',
  },
  {
    emoji: '📊',
    title: 'Live analytics',
    description: 'Track sales, check-ins, and story reach as the night unfolds.',
  },
  {
    emoji: '🛡️',
    title: 'Moderate the feed',
    description: 'Approve, remove, or pin posts. Your event, your story.',
  },
  {
    emoji: '📣',
    title: 'Reach the right crowd',
    description: 'Get in front of Accra’s most active goers, not just scrollers.',
  },
];

export const WAITLIST_BENEFITS: WaitlistBenefit[] = [
  { emoji: '🚀', label: 'Early access in Accra' },
  { emoji: '✨', label: 'Be first when we launch' },
  { emoji: '🚫', label: 'No spam, ever' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Live Feed', href: '/#live-feed' },
      { label: 'Features', href: '/#features' },
      { label: 'For organizers', href: '/#organizers' },
      { label: 'Join the waitlist', href: '/waitlist' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/#' },
      { label: 'Careers', href: '/#' },
      { label: 'Press', href: '/#' },
      { label: 'Contact', href: '/#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '/#' },
      { label: 'Terms', href: '/#' },
      { label: 'Cookies', href: '/#' },
    ],
  },
];