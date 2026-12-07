// src/ui/views/HeroOverlayView.ts

import { BaseComponent } from '../../components/BaseComponent';
import { HudFrameButton } from '../../components/HudFrameButton/HudFrameButton';
import { HudInfoCard } from '../../components/HudInfoCard/HudInfoCard';

export interface HeroOverlayViewProps {
  onNavigateSection: (sectionId: string) => void;
}

/**
 * Vista principal del Hero HUD superpuesta sobre el lienzo 3D (#back3d).
 */
export class HeroOverlayView extends BaseComponent<HeroOverlayViewProps> {
  private membersButton: HudFrameButton | null = null;
  private studioCard: HudInfoCard | null = null;

  public render(): string {
    return `
      <div class="container text-light hero-hud-container">
        <header class="hero-hud-header pt-3">
          <h1 class="display-4">ConscientiamStudios</h1>
          <p class="lead">estudio de desarrollo de software &amp; videogame</p>
        </header>

        <div class="container-fluid">
          <div class="row justify-content-end align-items-start g-2">
            <div class="col-auto">
              <aside id="hero-hud-panel" class="hero-hud-panel" aria-label="Accesos rápidos del estudio"></aside>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  protected override afterMount(): void {
    const panel = this.element?.querySelector<HTMLElement>('#hero-hud-panel');
    if (!panel) return;

    this.membersButton = new HudFrameButton({
      id: 'btn-members-hud',
      label: 'Members',
      sublabel: 'Integrantes del estudio',
      frameImgSrc: '/resources/imgs/components/button_img_marco.png',
      onClick: () => this.props.onNavigateSection('membersid'),
    });
    this.membersButton.mount(panel);

    this.studioCard = new HudInfoCard({
      title: 'Studio Indie Videogame',
      subtitle: 'and app webs',
      frameImgSrc: '/resources/imgs/components/gui_consc_cuadro-04.png',
    });
    this.studioCard.mount(panel);
  }

  public override destroy(): void {
    this.membersButton?.destroy();
    this.studioCard?.destroy();
    super.destroy();
  }
}
