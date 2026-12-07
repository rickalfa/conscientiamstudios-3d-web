// src/ui/views/MembersSectionView.ts

import { BaseComponent } from '../../components/BaseComponent';
import { MemberCard } from '../../components/MemberCard/MemberCard';
import type { Member } from '../../models/Member.model';

export interface MembersSectionViewProps {
  members: readonly Member[];
}

/**
 * Vista encargada de renderizar la colección de integrantes del estudio.
 */
export class MembersSectionView extends BaseComponent<MembersSectionViewProps> {
  private readonly cards: MemberCard[] = [];

  public render(): string {
    return `<div class="members-list d-flex flex-wrap gap-4"></div>`;
  }

  protected override afterMount(): void {
    if (!this.element) return;

    this.props.members.forEach((member) => {
      const card = new MemberCard({ member });
      card.mount(this.element!);
      this.cards.push(card);
    });
  }

  public override destroy(): void {
    this.cards.forEach((card) => card.destroy());
    this.cards.length = 0;
    super.destroy();
  }
}
