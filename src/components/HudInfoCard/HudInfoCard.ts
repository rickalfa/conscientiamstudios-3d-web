// src/components/HudInfoCard/HudInfoCard.ts

import { BaseComponent } from '../BaseComponent';

export interface HudInfoCardProps {
  title: string;
  subtitle: string;
  frameImgSrc?: string;
}

const DEFAULT_CARD_FRAME = '/resources/imgs/components/gui_consc_cuadro-04.png';

/**
 * Tarjeta informativa decorativa estilo Sci-Fi HUD.
 */
export class HudInfoCard extends BaseComponent<HudInfoCardProps> {
  public render(): string {
    const { title, subtitle, frameImgSrc = DEFAULT_CARD_FRAME } = this.props;

    return `
      <div class="hud-info-card">
        <img
          src="${frameImgSrc}"
          alt=""
          aria-hidden="true"
          class="hud-info-card__bg"
        />
        <div class="hud-info-card__content">
          <h2 class="hud-info-card__title">${title}</h2>
          <p class="hud-info-card__subtitle">${subtitle}</p>
        </div>
      </div>
    `;
  }
}
