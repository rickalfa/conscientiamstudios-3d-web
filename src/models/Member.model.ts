// src/models/Member.model.ts

export interface MemberLink {
  label: string;
  url: string;
  iconClass: string;
}

export interface Member {
  id: string;
  name: string;
  avatarUrl: string;
  occupation: string;
  about: string;
  links: readonly MemberLink[];
}

export const STUDIO_MEMBERS: readonly Member[] = [
  {
    id: 'ricardo-betancourt',
    name: 'Ricardo Betancourt',
    avatarUrl: '/resources/imgs/foto_perfil.jpeg',
    occupation:
      'Creador de Conscientiamstudios, desarrollador de app-web, diseñador de modelos 3D y animaciones.',
    about:
      'Soy analista programador, y me gusta mucho crear cosas desde cero. La programación me permite darle vida a mis ideas.',
    links: [
      {
        label: '3D Works (ArtStation)',
        url: 'https://www.artstation.com/shamael6',
        iconClass: 'bi bi-badge-3d-fill',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/rickalfa',
        iconClass: 'bi bi-github',
      },
      {
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/ricardo-betancourt-076920148',
        iconClass: 'bi bi-linkedin',
      },
    ],
  },
];
