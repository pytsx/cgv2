import * as THREE from "three";

export function prepareSceneForWeb(scene: THREE.Object3D) {
  scene.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map((material) => cloneAndStoreMaterial(material));
    } else if (mesh.material) {
      mesh.material = cloneAndStoreMaterial(mesh.material);
    }
  });
}

export function cloneAndStoreMaterial(material: THREE.Material) {
  const cloned = material.clone() as THREE.Material & {
    color?: THREE.Color;
    emissive?: THREE.Color;
    emissiveIntensity?: number;
    userData: Record<string, unknown>;
  };

  if (cloned.color) {
    cloned.userData.originalColor = cloned.color.clone();
  }

  return cloned;
}

export function centerAndNormalize(scene: THREE.Object3D) {
  const box = new THREE.Box3().setFromObject(scene);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  scene.position.sub(center);

  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  const normalizedScale = 2.4 / maxAxis;
  scene.scale.setScalar(normalizedScale);
}

export function applyAccent(scene: THREE.Object3D, accentColor: string, selected: boolean, hovered: boolean) {
  const accent = new THREE.Color(accentColor);
  const intensity = selected ? 0.55 : hovered ? 0.25 : 0;

  scene.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;

    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

    materials.forEach((material) => {
      const editable = material as THREE.Material & {
        color?: THREE.Color;
        emissive?: THREE.Color;
        emissiveIntensity?: number;
        userData: Record<string, unknown>;
      };

      if (editable.color) {
        const original = editable.userData.originalColor;
        if (original instanceof THREE.Color) {
          editable.color.copy(original).lerp(accent, intensity);
        }
      }

      if (editable.emissive) {
        editable.emissive.copy(selected || hovered ? accent : new THREE.Color("#000000"));
        editable.emissiveIntensity = selected ? 0.55 : hovered ? 0.22 : 0;
      }
    });
  });
}
