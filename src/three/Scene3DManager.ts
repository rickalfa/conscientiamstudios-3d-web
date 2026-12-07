// src/three/Scene3DManager.ts

import * as THREE from 'three';
import {
  Lensflare,
  LensflareElement,
} from 'three/examples/jsm/objects/Lensflare.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Model3DConfig } from '../models/Project3D.model';

/**
 * Gestor tipado de la escena 3D con Three.js, desacoplado de la capa UI.
 * Carga y anima los modelos definidos en `Model3DConfig[]`.
 */
export class Scene3DManager {
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly clock: THREE.Clock;
  private readonly loadingManager: THREE.LoadingManager;
  private readonly fbxLoader: FBXLoader;
  private readonly gltfLoader: GLTFLoader;
  private readonly mixers: THREE.AnimationMixer[] = [];
  private controls: OrbitControls | null = null;
  private animationFrameId: number | null = null;

  private readonly handleResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  constructor(private readonly containerId: string = 'back3d') {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color().setHSL(
      0.51,
      0.4,
      0.01,
      THREE.SRGBColorSpace
    );

    this.clock = new THREE.Clock();

    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(-3, 2, 8.5);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.shadowMap.enabled = true;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.8;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.loadingManager = new THREE.LoadingManager();
    this.fbxLoader = new FBXLoader(this.loadingManager);
    this.gltfLoader = new GLTFLoader(this.loadingManager);
  }

  public initialize(models: readonly Model3DConfig[]): void {
    const container = document.getElementById(this.containerId);
    if (!container) {
      console.error(`[Scene3DManager] Contenedor #${this.containerId} no encontrado.`);
      return;
    }

    container.appendChild(this.renderer.domElement);

    this.setupLightsAndEnvironment();
    this.setupControls();
    this.loadModels(models);

    window.addEventListener('resize', this.handleResize);
    this.startLoop();
  }

  private setupLightsAndEnvironment(): void {
    // Geometría de referencia de escena
    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: 0x00ff00 })
    );
    cube.position.set(1, 2, 20);
    this.scene.add(cube);

    // Luz direccional con sombras
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.15);
    dirLight.position.set(0, 100, 10);
    dirLight.castShadow = true;
    dirLight.shadow.camera.top = 180;
    dirLight.shadow.camera.bottom = -100;
    dirLight.shadow.camera.left = -120;
    dirLight.shadow.camera.right = 120;
    this.scene.add(dirLight);

    // Luces puntuales con Lensflare
    const textureLoader = new THREE.TextureLoader(this.loadingManager);
    const textureFlare0 = textureLoader.load('/models3d/textures/lensflare0.png');
    const textureFlare3 = textureLoader.load('/models3d/textures/lensflare3.png');

    this.addLensflareLight(textureFlare0, textureFlare3, 0.55, 0.9, 0.5, 5000, 0, -1000);
    this.addLensflareLight(textureFlare0, textureFlare3, 0.08, 0.8, 0.5, -3, 2, 3);
  }

  private addLensflareLight(
    flare0: THREE.Texture,
    flare3: THREE.Texture,
    h: number,
    s: number,
    l: number,
    x: number,
    y: number,
    z: number
  ): void {
    const light = new THREE.PointLight(0xffffff, 1.5, 2000, 0);
    light.color.setHSL(h, s, l);
    light.position.set(x, y, z);
    this.scene.add(light);

    const lensflare = new Lensflare();
    lensflare.addElement(new LensflareElement(flare0, 700, 0, light.color));
    lensflare.addElement(new LensflareElement(flare3, 60, 0.6));
    lensflare.addElement(new LensflareElement(flare3, 70, 0.7));
    lensflare.addElement(new LensflareElement(flare3, 120, 0.9));
    lensflare.addElement(new LensflareElement(flare3, 70, 1));
    light.add(lensflare);
  }

  private setupControls(): void {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0, 0);
    this.controls.enableDamping = true;
    this.controls.update();
  }

  private loadModels(models: readonly Model3DConfig[]): void {
    models.forEach((config) => {
      if (config.format === 'fbx') {
        this.loadFbxModel(config);
      } else {
        this.loadGlbModel(config);
      }
    });
  }

  private loadFbxModel(config: Model3DConfig): void {
    this.fbxLoader.load(
      config.path,
      (object) => {
        this.applyModelTransformsAndShadows(object, config);

        if (object.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(object);
          if (config.playAllAnimations) {
            object.animations.forEach((clip) => mixer.clipAction(clip).play());
          } else {
            mixer.clipAction(object.animations[0]).play();
          }
          this.mixers.push(mixer);
        }

        this.scene.add(object);
      },
      undefined,
      (error) => {
        console.error(`[Scene3DManager] Error al cargar FBX (${config.path}):`, error);
      }
    );
  }

  private loadGlbModel(config: Model3DConfig): void {
    this.gltfLoader.load(
      config.path,
      (gltf) => {
        const model = gltf.scene;
        this.applyModelTransformsAndShadows(model, config);

        if (gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          if (config.playAllAnimations !== false) {
            gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
          } else {
            mixer.clipAction(gltf.animations[0]).play();
          }
          this.mixers.push(mixer);
        }

        this.scene.add(model);
      },
      undefined,
      (error) => {
        console.error(`[Scene3DManager] Error al cargar GLB (${config.path}):`, error);
      }
    );
  }

  private applyModelTransformsAndShadows(
    object: THREE.Object3D,
    config: Model3DConfig
  ): void {
    const [px, py, pz] = config.position;
    object.position.set(px, py, pz);

    if (config.scale) {
      const [sx, sy, sz] = config.scale;
      object.scale.set(sx, sy, sz);
    }

    object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = config.castShadow;
        child.receiveShadow = config.receiveShadow;
      }
    });
  }

  private startLoop(): void {
    const animate = (): void => {
      this.animationFrameId = requestAnimationFrame(animate);

      const delta = this.clock.getDelta();
      for (const mixer of this.mixers) {
        mixer.update(delta);
      }

      this.controls?.update();
      this.renderer.render(this.scene, this.camera);
    };

    animate();
  }

  public dispose(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    window.removeEventListener('resize', this.handleResize);
    this.controls?.dispose();
    this.renderer.dispose();
  }
}
