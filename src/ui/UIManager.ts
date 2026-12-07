// src/ui/UIManager.ts

import { SocialHudBar } from '../components/SocialHudBar/SocialHudBar';
import { HeroOverlayView } from './views/HeroOverlayView';
import { HomeContentView } from './views/HomeContentView';
import {
  STUDIO_GALLERY,
  STUDIO_GAMES,
  STUDIO_MEMBERS,
  STUDIO_SOCIAL_LINKS,
  STUDIO_TOOLS,
} from '../models';

/**
 * Orquestador principal de la capa UI.
 * Coordina el Hero HUD, las vistas de contenido y la barra de redes sociales.
 */
export class UIManager {
  private heroView: HeroOverlayView | null = null;
  private homeContentView: HomeContentView | null = null;
  private socialBar: SocialHudBar | null = null;
  private isContentMounted = false;

  public initialize(): void {
    this.mountHero();
    this.mountSocialFooter();
  }

  private mountHero(): void {
    const heroContainer = document.getElementById('scene-main');
    if (!heroContainer) return;

    heroContainer.innerHTML = '';
    this.heroView = new HeroOverlayView({
      onNavigateSection: (sectionId) => this.navigateToSection(sectionId),
    });
    this.heroView.mount(heroContainer);
  }

  private mountSocialFooter(): void {
    const footerContainer = document.getElementById('social-footer-root');
    if (!footerContainer) return;

    footerContainer.innerHTML = '';
    this.socialBar = new SocialHudBar({
      links: STUDIO_SOCIAL_LINKS,
    });
    this.socialBar.mount(footerContainer);
  }

  /**
   * Monta la vista de secciones (si aún no existe) y desplaza suavemente hacia la sección solicitada.
   */
  public navigateToSection(sectionId: string): void {
    if (!this.isContentMounted) {
      const mainSectionContainer = document.getElementById('seccionmain');
      if (mainSectionContainer) {
        this.homeContentView = new HomeContentView({
          members: STUDIO_MEMBERS,
          tools: STUDIO_TOOLS,
          games: STUDIO_GAMES,
          gallery: STUDIO_GALLERY,
        });
        this.homeContentView.mount(mainSectionContainer);
        this.isContentMounted = true;
      }

      const vizualElement = document.getElementById('vizual');
      if (vizualElement) {
        vizualElement.classList.add('vizual--scrollable');
      }
    }

    const sectionWrapper = document.getElementById('seccionmain');
    const targetSection = document.getElementById(sectionId);

    if (sectionWrapper) {
      sectionWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (targetSection && targetSection !== sectionWrapper) {
      const scrollBox = document.querySelector<HTMLElement>('.boxsc');
      if (scrollBox) {
        const offsetTop = targetSection.offsetTop - scrollBox.offsetTop;
        scrollBox.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
      }
    }
  }
}
