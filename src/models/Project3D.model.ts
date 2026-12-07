// src/models/Project3D.model.ts

export type Vector3Tuple = readonly [number, number, number];

export type Model3DFormat = 'fbx' | 'glb';

export interface Model3DConfig {
  id: string;
  name: string;
  path: string;
  format: Model3DFormat;
  position: Vector3Tuple;
  scale?: Vector3Tuple;
  castShadow: boolean;
  receiveShadow: boolean;
  playAllAnimations?: boolean;
}

export interface StudioTool {
  name: string;
  iconUrl: string;
  alt: string;
}

export interface GameProject {
  id: string;
  title: string;
  genre: string;
  platform: string;
  coverUrl: string;
  externalUrl: string;
}

export interface GallerySlide {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export const STUDIO_3D_MODELS: readonly Model3DConfig[] = [
  {
    id: 'artifact-medium-ring',
    name: 'Artifact Medium Ring',
    path: '/models3d/artifact_ring/artifact_medium_ring_01.fbx',
    format: 'fbx',
    position: [-3, 2, 3],
    castShadow: true,
    receiveShadow: true,
  },
  {
    id: 'homi-character',
    name: 'Homi 3D',
    path: '/models3d/homi/homi_3d_02.fbx',
    format: 'fbx',
    position: [-3.1, 1.5, 2],
    castShadow: true,
    receiveShadow: true,
  },
  {
    id: 'ring-power',
    name: 'Ring Power ConscientiamStudios',
    path: '/models3d/artifact_ring_anim/ring_power_conscientiamstudios.glb',
    format: 'glb',
    position: [-3.1, 1.5, 2],
    scale: [100, 100, 100],
    castShadow: true,
    receiveShadow: true,
    playAllAnimations: true,
  },
];

export const STUDIO_TOOLS: readonly StudioTool[] = [
  {
    name: 'Maya',
    iconUrl: '/resources/imgs/maya_icon.jpg',
    alt: 'Autodesk Maya',
  },
  {
    name: 'Blender',
    iconUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Blender_logo_no_text.svg/120px-Blender_logo_no_text.svg.png',
    alt: 'Blender',
  },
  {
    name: 'Substance',
    iconUrl: '/resources/imgs/subtancepainter_logo.jpg',
    alt: 'Substance Painter',
  },
  {
    name: 'Unreal Engine',
    iconUrl: '/resources/imgs/unreal_logo_02.jpg',
    alt: 'Unreal Engine',
  },
];

export const STUDIO_GAMES: readonly GameProject[] = [
  {
    id: 'wound-in-silence',
    title: 'WOUND In Silence',
    genre: 'Horror Pc-Game.',
    platform: 'Pc - Game',
    coverUrl: '/resources/imgs/wound_insilence_portada_02.jpg',
    externalUrl: 'http://woundinsilence.com/',
  },
];

export const STUDIO_GALLERY: readonly GallerySlide[] = [
  {
    id: 'dragon-ragnar',
    imageUrl: '/resources/imgs/ricardo-betancourt-ragnar-color.jpg',
    alt: 'Dragón 3D',
    caption: 'Dragón 3D – Modelo Creature',
  },
  {
    id: 'terreno-wis',
    imageUrl: '/resources/imgs/ricardo-betancourt-terreno-level-01-wis-03.jpg',
    alt: 'Terreno Natural',
    caption: 'Terreno natural – Proyecto 3D',
  },
  {
    id: 'render-logo',
    imageUrl: '/resources/imgs/ricardo-betancourt-render-logo-conscientiamsutdios-02.jpg',
    alt: 'Render Logo ConscientiamStudios',
    caption: 'Terreno texturizado – Substance Painter',
  },
];
