import * as THREE from 'three';

export type AnimatedARGroup = THREE.Group & {
  userData: THREE.Group['userData'] & {
    baseY?: number;
    startTime?: number;
    rings?: THREE.Object3D[];
    particles?: THREE.Points;
    revealItems?: Array<{ object: THREE.Object3D; delay: number; baseY: number }>;
    socialNodes?: THREE.Object3D[];
  };
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function updateARAnimations(root: AnimatedARGroup, elapsed: number, delta: number) {
  const startedAt = root.userData.startTime ?? 0;
  const t = Math.max(0, elapsed - startedAt);
  const ease = 1 - Math.exp(-t * 2.7);
  const baseY = root.userData.baseY ?? 0;
  root.position.y = baseY + 0.12 * ease + Math.sin(elapsed * 1.15) * 0.012;
  root.rotation.y = Math.sin(elapsed * 0.42) * 0.025;

  root.userData.revealItems?.forEach(({ object, delay, baseY: itemY }) => {
    const progress = clamp01((t - delay) / 0.55);
    const smooth = 1 - Math.pow(1 - progress, 3);
    object.scale.setScalar(0.72 + smooth * 0.28);
    object.position.y = itemY - (1 - smooth) * 0.07;
    object.traverse((child) => {
      const mesh = child as THREE.Mesh;
      const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      materials.forEach((material) => {
        if ('opacity' in material) (material as THREE.Material).opacity = smooth;
      });
    });
  });

  root.userData.rings?.forEach((ring, index) => {
    ring.rotation.z += delta * (index % 2 === 0 ? 0.16 : -0.12);
    ring.scale.setScalar(0.92 + Math.sin(elapsed * 1.7 + index) * 0.035);
  });

  root.userData.socialNodes?.forEach((node, index) => {
    const phase = (index * Math.PI * 2) / (root.userData.socialNodes?.length || 4);
    const angle = phase + elapsed * 0.22;
    node.position.x = Math.cos(angle) * 0.31;
    node.position.y = -0.12 + Math.sin(angle) * 0.16;
    node.rotation.z = Math.sin(elapsed + index) * 0.08;
  });

  if (root.userData.particles) {
    const positions = root.userData.particles.geometry.attributes.position as THREE.BufferAttribute;
    const array = positions.array as Float32Array;
    for (let i = 1; i < array.length; i += 3) {
      array[i] += delta * (0.035 + (i % 5) * 0.003);
      if (array[i] > 0.6) array[i] = -0.2;
    }
    positions.needsUpdate = true;
  }
}
