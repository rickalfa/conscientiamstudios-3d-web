// src/models/SocialLink.model.ts

export type SocialPlatform =
  | 'reddit'
  | 'youtube'
  | 'instagram'
  | 'twitch'
  | 'x'
  | 'facebook'
  | 'discord'
  | 'github'
  | 'linkedin'
  | 'artstation';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  url: string;
  iconClass: string;
}

export const STUDIO_SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'reddit',
    label: 'Reddit',
    url: 'https://www.reddit.com/',
    iconClass: 'bi bi-reddit',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/',
    iconClass: 'bi bi-youtube',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/',
    iconClass: 'bi bi-instagram',
  },
  {
    id: 'twitch',
    label: 'Twitch',
    url: 'https://www.twitch.tv/',
    iconClass: 'bi bi-twitch',
  },
  {
    id: 'x',
    label: 'X',
    url: 'https://x.com/',
    iconClass: 'bi bi-twitter-x',
  },
];
