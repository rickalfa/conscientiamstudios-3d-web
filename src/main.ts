// src/main.ts

import './styles/mybootssaas.scss';
import * as bootstrap from 'bootstrap';

import { appContext } from './app/AppContext';
import { STUDIO_3D_MODELS } from './models';
import { Scene3DManager } from './three';
import { UIManager } from './ui';

console.log('ConscientiamStudios iniciando — Bootstrap:', bootstrap.Collapse.VERSION);

// 1. Inicializar capa 3D (Three.js) desacoplada usando el catálogo de modelos
const scene3DManager = new Scene3DManager('back3d');
scene3DManager.initialize(STUDIO_3D_MODELS);

// 2. Inicializar capa UI (Componentes + Vistas) y contexto de aplicación
const uiManager = new UIManager();

document.addEventListener('DOMContentLoaded', async () => {
  uiManager.initialize();
  await appContext.initialize();
});
