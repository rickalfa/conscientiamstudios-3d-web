// src/components/HudFrameButton/HudFrameButton.ts

import { BaseComponent } from '../BaseComponent';

export interface HudFrameButtonProps {
  id?: string;
  label: string;
  sublabel?: string;
  frameImgSrc?: string;
  onClick?: (event: MouseEvent) => void;
}

const DEFAULT_FRAME_IMG = '/resources/imgs/components/button_img_marco.png';

/**
 * Botón interactivo estilo Sci-Fi HUD con el marco gráfico `button_img_marco.png`.
 */
export class HudFrameButton extends BaseComponent<HudFrameButtonProps> {
  public render(): string {
    const { id, label, sublabel, frameImgSrc = DEFAULT_FRAME_IMG } = this.props;
    const idAttr = id ? `id="${id}"` : '';

    return `
      <button type="button" ${idAttr} class="hud-frame-btn">
        <img
          src="${frameImgSrc}"
          alt=""
          aria-hidden="true"
          class="hud-frame-btn__bg"
        />
        <span class="hud-frame-btn__content">
          <span class="hud-frame-btn__title">${label}</span>
          ${sublabel ? `<span class="hud-frame-btn__subtitle">${sublabel}</span>` : ''}
        </span>
      </button>
    `;
  }

  protected override afterMount(): void {
    if (this.element && this.props.onClick) {
      this.element.addEventListener('click', this.props.onClick);
    }
  }
}
