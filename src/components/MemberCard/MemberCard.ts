// src/components/MemberCard/MemberCard.ts

import { BaseComponent } from '../BaseComponent';
import type { Member } from '../../models/Member.model';

export interface MemberCardProps {
  member: Member;
}

/**
 * Tarjeta de perfil de un integrante del estudio con acordeón Bootstrap 5.
 */
export class MemberCard extends BaseComponent<MemberCardProps> {
  public render(): string {
    const { member } = this.props;
    const accordionId = `accordion-${member.id}`;
    const occId = `collapse-occ-${member.id}`;
    const linksId = `collapse-links-${member.id}`;
    const aboutId = `collapse-about-${member.id}`;

    const linksHtml = member.links
      .map(
        (link) => `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer">
          <i class="${link.iconClass}" aria-hidden="true"></i> ${link.label}
        </a>
      `
      )
      .join('');

    return `
      <article class="card-container bg-warning mb-4">
        <div class="image-trapezoid p-3">
          <img class="avatar" src="${member.avatarUrl}" alt="${member.name}" />
          <div class="name text-dark">${member.name}</div>
        </div>

        <div id="${accordionId}" class="member-accordion p-2">
          <div class="card bg-dark mb-2">
            <button
              type="button"
              class="card-header member-accordion__btn"
              data-bs-toggle="collapse"
              data-bs-target="#${occId}"
              aria-expanded="true"
              aria-controls="${occId}"
            >
              <span>Occupation</span>
              <span aria-hidden="true">+</span>
            </button>
            <div id="${occId}" class="collapse show" data-bs-parent="#${accordionId}">
              <div class="card-body">
                ${member.occupation}
              </div>
            </div>
          </div>

          <div class="card bg-dark mb-2">
            <button
              type="button"
              class="card-header member-accordion__btn collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#${linksId}"
              aria-expanded="false"
              aria-controls="${linksId}"
            >
              <span>Social Links</span>
              <span aria-hidden="true">+</span>
            </button>
            <div id="${linksId}" class="collapse" data-bs-parent="#${accordionId}">
              <div class="card-body">
                ${linksHtml}
              </div>
            </div>
          </div>

          <div class="card bg-dark">
            <button
              type="button"
              class="card-header member-accordion__btn collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#${aboutId}"
              aria-expanded="false"
              aria-controls="${aboutId}"
            >
              <span>About Me</span>
              <span aria-hidden="true">+</span>
            </button>
            <div id="${aboutId}" class="collapse" data-bs-parent="#${accordionId}">
              <div class="card-body">
                ${member.about}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }
}
