// src/ui/views/HomeContentView.ts

import { BaseComponent } from '../../components/BaseComponent';
import { Navbar, type NavItem } from '../../components/Navbar/Navbar';
import { MembersSectionView } from './MembersSectionView';
import type { Member } from '../../models/Member.model';
import type {
  GallerySlide,
  GameProject,
  StudioTool,
} from '../../models/Project3D.model';

export interface HomeContentViewProps {
  members: readonly Member[];
  tools: readonly StudioTool[];
  games: readonly GameProject[];
  gallery: readonly GallerySlide[];
}

const SECTION_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', targetId: 'homeid' },
  { label: 'Games', targetId: 'gamesid' },
  { label: 'Members', targetId: 'membersid' },
  { label: 'Gallery', targetId: 'galleryid' },
  { label: 'Contact', targetId: 'contactid' },
];

/**
 * Vista principal de contenido del estudio (About, Games, Members, Gallery, Contact).
 */
export class HomeContentView extends BaseComponent<HomeContentViewProps> {
  private navbar: Navbar | null = null;
  private membersView: MembersSectionView | null = null;

  public render(): string {
    const toolsHtml = this.props.tools
      .map(
        (tool) => `
        <div class="tool">
          <img src="${tool.iconUrl}" alt="${tool.alt}" />
          <div class="tool-name">${tool.name}</div>
        </div>
      `
      )
      .join('');

    const gamesHtml = this.props.games
      .map(
        (game) => `
        <div class="col-auto">
          <div class="card game-feature-card">
            <img class="card-img-top" src="${game.coverUrl}" alt="${game.title}" />
            <div class="card-img-overlay">
              <h4 class="card-title text-light">${game.title}</h4>
              <p class="card-text text-info">${game.genre}</p>
              <a
                href="${game.externalUrl}"
                class="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Link access
              </a>
            </div>
          </div>
          <p class="mt-2">${game.platform}</p>
        </div>
      `
      )
      .join('');

    const gallerySlidesHtml = this.props.gallery
      .map(
        (slide, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
          <img src="${slide.imageUrl}" alt="${slide.alt}" />
          <div class="carousel-caption">${slide.caption}</div>
        </div>
      `
      )
      .join('');

    return `
      <div class="home-content-wrapper container-fluid py-2">
        <div id="navbar-slot"></div>

        <div class="row mt-2">
          <div class="col-lg-12">
            <div class="d-flex align-items-center bg-dark py-2 rounded-top">
              <h2 class="text-info px-4 mb-0">Conscientiamstudios</h2>
            </div>
          </div>

          <div class="col-lg-12">
            <div class="bg-dark rounded-4" style="--bs-bg-opacity: 0.72;">
              <div
                class="boxsc text-white rounded-3"
                data-bs-spy="scroll"
                data-bs-target="#mainnavbar"
                data-bs-root-margin="0px 0px -40%"
                data-bs-smooth-scroll="true"
              >
                <!-- ABOUT US -->
                <section id="homeid" class="subbox">
                  <h3>About Us</h3>
                  <div class="row">
                    <div class="col">
                      <p class="subboxtext">
                        En ConscientiamStudios creamos videojuegos, aplicaciones web y de escritorio con propósito.
                        Nuestra visión es desarrollar software que respete la privacidad, promueva el crecimiento personal
                        y fomente una convivencia social consciente. Creemos en la tecnología como herramienta de evolución, no de adicción.
                      </p>
                    </div>

                    <div class="col">
                      <h4>Herramientas que usamos</h4>
                      <div class="tool-grid">
                        ${toolsHtml}
                      </div>
                    </div>
                  </div>
                </section>

                <!-- GAMES -->
                <section id="gamesid" class="subbox">
                  <h3>Games</h3>
                  <div class="row justify-content-center">
                    ${gamesHtml}
                  </div>
                </section>

                <!-- MEMBERS -->
                <section id="membersid" class="subbox">
                  <h3>Members — Integrantes del estudio</h3>
                  <div class="row">
                    <div class="col-lg-12">
                      <div id="membercontentid"></div>
                    </div>
                  </div>
                </section>

                <!-- GALLERY -->
                <section id="galleryid" class="subbox">
                  <h3>3D-Design para videojuegos</h3>
                  <div class="container m-1">
                    <h4 class="text-center mb-2">Galería de Proyectos 3D</h4>
                    <div id="carousel3D" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
                      <div class="carousel-inner">
                        ${gallerySlidesHtml}
                      </div>
                      <button
                        class="carousel-control-prev"
                        type="button"
                        data-bs-target="#carousel3D"
                        data-bs-slide="prev"
                        aria-label="Proyecto anterior"
                      >
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                      </button>
                      <button
                        class="carousel-control-next"
                        type="button"
                        data-bs-target="#carousel3D"
                        data-bs-slide="next"
                        aria-label="Proyecto siguiente"
                      >
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                      </button>
                    </div>
                  </div>
                </section>

                <!-- CONTACT -->
                <section id="contactid" class="subbox">
                  <h3>Contact Form</h3>
                  <p>Formulario de contacto</p>
                  <form action="/action_contact">
                    <div class="mb-3">
                      <label for="contact-email" class="form-label">Email de contacto:</label>
                      <input
                        type="email"
                        class="form-control"
                        placeholder="nombre@ejemplo.com"
                        id="contact-email"
                        name="email"
                        autocomplete="email"
                        required
                      />
                    </div>
                    <div class="mb-3">
                      <label for="contact-message" class="form-label">Mensaje:</label>
                      <textarea
                        class="form-control"
                        id="contact-message"
                        name="message"
                        rows="3"
                        required
                      ></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Enviar</button>
                  </form>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  protected override afterMount(): void {
    if (!this.element) return;

    const navbarSlot = this.element.querySelector<HTMLElement>('#navbar-slot');
    if (navbarSlot) {
      this.navbar = new Navbar({
        brandTitle: 'Conscientiamstudios',
        logoUrl: '/resources/imgs/logo_ccts_favicon.png',
        items: SECTION_NAV_ITEMS,
      });
      this.navbar.mount(navbarSlot);
    }

    const membersSlot = this.element.querySelector<HTMLElement>('#membercontentid');
    if (membersSlot) {
      this.membersView = new MembersSectionView({
        members: this.props.members,
      });
      this.membersView.mount(membersSlot);
    }
  }

  public override destroy(): void {
    this.navbar?.destroy();
    this.membersView?.destroy();
    super.destroy();
  }
}
