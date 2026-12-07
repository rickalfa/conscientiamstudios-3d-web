// src/components/Navbar/Navbar.ts

import { BaseComponent } from '../BaseComponent';

export interface NavItem {
  label: string;
  targetId: string;
}

export interface NavbarProps {
  brandTitle: string;
  logoUrl: string;
  items: readonly NavItem[];
}

export class Navbar extends BaseComponent<NavbarProps> {
  public render(): string {
    const { brandTitle, logoUrl, items } = this.props;

    const navLinksHtml = items
      .map(
        (item) => `
        <li class="nav-item">
          <a class="nav-link" href="#${item.targetId}">${item.label}</a>
        </li>
      `
      )
      .join('');

    return `
      <nav id="mainnavbar" class="navbar navbar-dark bg-dark rounded-pill sticky-top" aria-label="Secciones del estudio">
        <div class="container-fluid">
          <img
            src="${logoUrl}"
            width="35"
            height="35"
            class="img-rounded"
            alt="Logo ${brandTitle}"
          />
          <a class="navbar-brand text-light" href="#scene-main">${brandTitle}</a>
          <ul class="nav nav-pills">
            ${navLinksHtml}
          </ul>
        </div>
      </nav>
    `;
  }
}
