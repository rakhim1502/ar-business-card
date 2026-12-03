import { MindARThree } from 'mind-ar/dist/mindar-image-three.prod.js';
import * as THREE from 'three';
import { createBusinessCardHologram } from './ThreeScene';
import { updateARAnimations, type AnimatedARGroup } from './ARAnimations';
import { profile } from '../data/profile';

type MindARInstance = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.Camera;
  addAnchor: (index: number) => { group: THREE.Group; onTargetFound?: () => void; onTargetLost?: () => void };
  start: () => Promise<void>;
  stop: () => void;
  switchCamera: () => void | Promise<void>;
};

export type ARCallbacks = {
  onTargetFound?: () => void;
  onTargetLost?: () => void;
};

export class MindARController {
  private instance: MindARInstance | null = null;
  private hologram: AnimatedARGroup | null = null;
  private clock = new THREE.Clock();
  private disposed = false;

  constructor(private container: HTMLElement, private targetUrl: string, private callbacks: ARCallbacks = {}) {}

  async start() {
    if (this.instance) return;
    this.disposed = false;
    const mindar = new MindARThree({
      container: this.container,
      imageTargetSrc: this.targetUrl,
      maxTrack: 1,
      uiLoading: 'no',
      uiScanning: 'no',
      uiError: 'no',
      filterMinCF: 0.0001,
      filterBeta: 1000,
      warmupTolerance: 8,
      missTolerance: 6,
      resolution: '720p',
    }) as MindARInstance;

    this.instance = mindar;
    const { renderer, scene } = mindar;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);

    const anchor = mindar.addAnchor(0);
    this.hologram = createBusinessCardHologram(anchor.group);
    anchor.onTargetFound = () => {
      if (this.hologram) this.hologram.userData.startTime = this.clock.elapsedTime;
      this.callbacks.onTargetFound?.();
    };
    anchor.onTargetLost = () => {
      this.callbacks.onTargetLost?.();
    };

    await mindar.start();
    if (this.disposed) return;
    this.clock.start();
    renderer.setAnimationLoop(() => {
      const delta = Math.min(this.clock.getDelta(), 0.05);
      if (this.hologram) updateARAnimations(this.hologram, this.clock.elapsedTime, delta);
      renderer.render(scene, mindar.camera);
    });
  }

  async switchCamera() {
    if (this.instance) await this.instance.switchCamera();
  }

  stop() {
    if (!this.instance) return;
    this.instance.renderer.setAnimationLoop(null);
    this.instance.stop();
    this.disposeScene();
    this.instance = null;
    this.hologram = null;
  }

  dispose() {
    this.disposed = true;
    this.stop();
    // MindAR inserts a video element alongside its canvas; stop and remove leftovers on route changes.
    this.container.querySelectorAll('video').forEach((video) => {
      video.pause();
      video.srcObject = null;
      video.remove();
    });
    this.container.querySelectorAll('canvas').forEach((canvas) => canvas.remove());
  }

  private disposeScene() {
    const renderer = this.instance?.renderer;
    if (this.hologram) {
      this.hologram.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
        materials.forEach((material) => {
          const maybeMap = (material as THREE.MeshBasicMaterial).map;
          maybeMap?.dispose?.();
          material.dispose();
        });
      });
    }
    renderer?.dispose();
  }
}

export function targetUrlFromProfile(mode: 'demo' | 'custom', demoUrl: string, customUrl: string) {
  return mode === 'demo' ? demoUrl : customUrl;
}

export const arProfileLabel = `${profile.firstName} ${profile.lastName}`;
