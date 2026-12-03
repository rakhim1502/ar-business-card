import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { profile, displayName } from '../data/profile';
import type { AnimatedARGroup } from './ARAnimations';

function textTexture(title: string, subtitle: string, accent = '#53d8ff') {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 92px Inter, Arial, sans-serif';
  ctx.fillText(title.slice(0, 22), 42, 142);
  ctx.fillStyle = accent;
  ctx.font = '500 46px Inter, Arial, sans-serif';
  ctx.fillText(subtitle.slice(0, 42), 46, 222);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function labelPlane(title: string, subtitle: string, width: number, height: number, y: number, x = 0) {
  const geometry = new THREE.PlaneGeometry(width, height);
  const material = new THREE.MeshBasicMaterial({
    map: textTexture(title, subtitle),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, 0.055);
  mesh.userData.baseY = y;
  return mesh;
}

function createAvatar(group: THREE.Group) {
  const avatar = new THREE.Group();
  avatar.position.set(-0.31, 0.02, 0.11);
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(0.115, 48),
    new THREE.MeshBasicMaterial({ color: '#142744', transparent: true, opacity: 0.98, side: THREE.DoubleSide }),
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.12, 0.007, 8, 64),
    new THREE.MeshBasicMaterial({ color: '#63e6ff', transparent: true, opacity: 0.9 }),
  );
  avatar.add(disc, ring);
  const initialCanvas = document.createElement('canvas');
  initialCanvas.width = 256;
  initialCanvas.height = 256;
  const context = initialCanvas.getContext('2d');
  if (context) {
    context.fillStyle = '#122a4a';
    context.fillRect(0, 0, 256, 256);
    context.fillStyle = '#ecfbff';
    context.font = '700 112px Inter, Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(`${profile.firstName[0]}${profile.lastName[0]}`, 128, 130);
  }
  const texture = new THREE.CanvasTexture(initialCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const initials = new THREE.Mesh(
    new THREE.CircleGeometry(0.087, 48),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide }),
  );
  initials.position.z = 0.012;
  avatar.add(initials);

  if (profile.avatar) {
    const loader = new THREE.TextureLoader();
    loader.load(profile.avatar, (map) => {
      map.colorSpace = THREE.SRGBColorSpace;
      initials.material = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
    });
  }
  group.add(avatar);
  return avatar;
}

function createSocialOrbit(group: THREE.Group) {
  const labels = ['TG', 'IG', 'IN', 'WA'];
  const nodes: THREE.Object3D[] = [];
  labels.forEach((label, index) => {
    const angle = (Math.PI * 2 * index) / labels.length - Math.PI / 2;
    const node = new THREE.Group();
    node.position.set(Math.cos(angle) * 0.31, -0.12 + Math.sin(angle) * 0.19, 0.12);
    const circle = new THREE.Mesh(
      new THREE.CircleGeometry(0.052, 40),
      new THREE.MeshBasicMaterial({ color: index % 2 ? '#7c68e9' : '#2cbde8', transparent: true, opacity: 0.95, side: THREE.DoubleSide }),
    );
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 45px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 64, 66);
    }
    const tex = new THREE.CanvasTexture(canvas);
    const badge = new THREE.Mesh(
      new THREE.CircleGeometry(0.04, 32),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }),
    );
    badge.position.z = 0.004;
    node.add(circle, badge);
    node.userData.phase = index * 0.7;
    node.scale.setScalar(0.72);
    group.add(node);
    nodes.push(node);
  });
  return nodes;
}

function createParticleField(group: THREE.Group) {
  const count = 90;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 1.25;
    positions[i * 3 + 1] = Math.random() * 0.72 - 0.15;
    positions[i * 3 + 2] = 0.08 + Math.random() * 0.16;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ color: '#6de7ff', size: 0.008, transparent: true, opacity: 0.7, depthWrite: false }),
  );
  group.add(points);
  return points;
}

export function createBusinessCardHologram(anchorGroup: THREE.Group): AnimatedARGroup {
  const root = new THREE.Group() as AnimatedARGroup;
  root.position.set(0, 0.48, 0.06);
  root.userData.baseY = 0.48;
  root.userData.startTime = 0;
  anchorGroup.add(root);

  // Glass hologram panel floats just above the printed card while staying attached to its image anchor.
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.53),
    new THREE.MeshBasicMaterial({ color: '#07172d', transparent: true, opacity: 0.83, side: THREE.DoubleSide, depthWrite: false }),
  );
  panel.position.z = 0.035;
  root.add(panel);

  const border = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.94, 0.55, 0.008)),
    new THREE.LineBasicMaterial({ color: '#62ddff', transparent: true, opacity: 0.95 }),
  );
  border.position.z = 0.04;
  root.add(border);

  const revealItems: Array<{ object: THREE.Object3D; delay: number; baseY: number }> = [];
  const avatar = createAvatar(root);
  revealItems.push({ object: avatar, delay: 0.08, baseY: avatar.position.y });
  const nameLabel = labelPlane(displayName, '', 0.54, 0.105, 0.16, 0.14);
  const roleLabel = labelPlane(profile.position, '', 0.54, 0.075, 0.055, 0.14);
  const companyLabel = labelPlane(profile.company, profile.website.replace(/^https?:\/\//, ''), 0.55, 0.09, -0.07, 0.14);
  root.add(nameLabel, roleLabel, companyLabel);
  revealItems.push({ object: nameLabel, delay: 0.18, baseY: 0.16 });
  revealItems.push({ object: roleLabel, delay: 0.4, baseY: 0.055 });
  revealItems.push({ object: companyLabel, delay: 0.62, baseY: -0.07 });
  root.userData.revealItems = revealItems;

  const accentLine = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.004),
    new THREE.MeshBasicMaterial({ color: '#62ddff', transparent: true, opacity: 0.8, side: THREE.DoubleSide }),
  );
  accentLine.position.set(0.13, 0.055, 0.06);
  root.add(accentLine);

  const rings: THREE.Object3D[] = [];
  [0.16, 0.21].forEach((radius, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.0035, 8, 96),
      new THREE.MeshBasicMaterial({ color: index ? '#a78bfa' : '#57e3ff', transparent: true, opacity: 0.62 }),
    );
    ring.position.set(-0.31, 0.02, 0.08 + index * 0.004);
    ring.rotation.x = 0.08 * index;
    root.add(ring);
    rings.push(ring);
  });
  root.userData.rings = rings;
  root.userData.particles = createParticleField(root);
  root.userData.socialNodes = createSocialOrbit(root);
  root.userData.socialNodes.forEach((node, index) => revealItems.push({ object: node, delay: 0.78 + index * 0.08, baseY: node.position.y }));

  if (profile.model3d) {
    new GLTFLoader().load(
      profile.model3d,
      (gltf) => {
        const model = gltf.scene;
        model.scale.setScalar(0.12);
        model.position.set(-0.31, 0.03, 0.15);
        root.add(model);
      },
      undefined,
      (error) => console.warn('Optional avatar model could not be loaded:', error),
    );
  }
  return root;
}
