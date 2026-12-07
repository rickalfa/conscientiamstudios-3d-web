// src/components/SocialHudBar/SocialHudBar.ts

import { BaseComponent } from '../BaseComponent';
import type { SocialLink } from '../../models/SocialLink.model';

export interface SocialHudBarProps {
  links: readonly SocialLink[];
}

/**
 * Barra inferior de redes sociales con diseño HUD (incluye Reddit, YouTube, Instagram, Twitch, X).
 */
export class SocialHudBar extends BaseComponent<SocialHudBarProps> {
  public render(): string {
    const itemsHtml = this.props.links
      .map(
        (link) => `
        <a
          href="${link.url}"
          class="social-hud-icon"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${link.label}"
        >
          <span class="hud-x" aria-hidden="true"></span>
          <i class="${link.iconClass}" aria-hidden="true"></i>
        </a>
      `
      )
      .join('');

    return `<nav class="social-footer-nav" aria-label="Redes sociales">${itemsHtml}</nav>`;
  }
}
