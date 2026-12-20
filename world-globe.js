import * as THREE from 'three';

function pointOnGlobe(lng, lat, radius = 1) {
  const longitude = lng * Math.PI / 180;
  const latitude = lat * Math.PI / 180;
  return new THREE.Vector3(
    radius * Math.cos(latitude) * Math.sin(longitude),
    radius * Math.sin(latitude),
    radius * Math.cos(latitude) * Math.cos(longitude),
  );
}

function getPolygons(outline) {
  if (!Array.isArray(outline?.polys)) return [];
  return outline.polys.map((polygon) => {
    if (!Array.isArray(polygon) || !polygon.length) return [];
    const isRing = Array.isArray(polygon[0]) && Number.isFinite(polygon[0][0]);
    const rings = isRing ? [polygon] : polygon;
    return rings.filter((ring) => Array.isArray(ring) && ring.length >= 2);
  }).filter((rings) => rings.length);
}

function outlineRings(outline) {
  return getPolygons(outline).flat();
}

function makeLines(outlines, radius, maxSegments = 26000) {
  const entries = Array.isArray(outlines) ? outlines : Object.values(outlines || {});
  const rings = entries.flatMap(outlineRings);
  const pointCount = rings.reduce((sum, ring) => sum + ring.length, 0);
  const baseStep = Math.max(1, Math.ceil(pointCount / Math.max(1, maxSegments)));
  const vertices = [];

  for (const ring of rings) {
    const count = ring.length;
    if (count < 2) continue;
    const closed = count > 2 && ring[0][0] === ring[count - 1][0] && ring[0][1] === ring[count - 1][1];
    const last = closed ? count - 1 : count;
    const step = Math.max(baseStep, Math.ceil(last / 1400));
    for (let i = 0; i < last; i += step) {
      const from = ring[i];
      const to = i + step < last ? ring[i + step] : ring[closed ? last : count - 1];
      if (!from || !to || !Number.isFinite(from[0]) || !Number.isFinite(from[1]) || !Number.isFinite(to[0]) || !Number.isFinite(to[1])) continue;
      const a = pointOnGlobe(from[0], from[1], radius);
      const b = pointOnGlobe(to[0], to[1], radius);
      vertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
    if (!closed && count > 2) {
      const a = pointOnGlobe(ring[count - 1][0], ring[count - 1][1], radius);
      const b = pointOnGlobe(ring[0][0], ring[0][1], radius);
      vertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

function simplifyRing(ring, maxPoints = 160) {
  const clean = ring.filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]));
  if (clean.length > 2 && clean[0][0] === clean[clean.length - 1][0] && clean[0][1] === clean[clean.length - 1][1]) clean.pop();
  if (clean.length <= maxPoints) return clean;
  const result = [];
  const step = clean.length / maxPoints;
  for (let i = 0; i < maxPoints; i++) result.push(clean[Math.floor(i * step)]);
  return result;
}

function unwrapRing(ring, referenceLongitude = null) {
  if (!ring.length) return [];
  const unwrapped = [];
  let previous = referenceLongitude === null ? ring[0][0] : ring[0][0] + 360 * Math.round((referenceLongitude - ring[0][0]) / 360);
  unwrapped.push(new THREE.Vector2(previous, ring[0][1]));
  for (let i = 1; i < ring.length; i++) {
    let longitude = ring[i][0];
    while (longitude - previous > 180) longitude -= 360;
    while (longitude - previous < -180) longitude += 360;
    unwrapped.push(new THREE.Vector2(longitude, ring[i][1]));
    previous = longitude;
  }
  return unwrapped;
}

// Earcut triangles are flat chords strung between points on the sphere.
// A chord spanning more than ~10 degrees sags below the ocean sphere
// (radius 1) and is hidden by it, which hollowed out every large country:
// only a coastal band of small triangles stayed above the surface.
// Split each triangle on the sphere until its edges are short enough
// that the whole chord stays above the surface, re-projecting the edge
// midpoints back onto the sphere as we go.
const MAX_FILL_EDGE = 3.5 * Math.PI / 180;

function pushSphericalTriangle(vertices, a, b, c, radius) {
  const stack = [[a, b, c]];
  while (stack.length) {
    const [p, q, r] = stack.pop();
    if (p.angleTo(q) <= MAX_FILL_EDGE && q.angleTo(r) <= MAX_FILL_EDGE && r.angleTo(p) <= MAX_FILL_EDGE) {
      vertices.push(
        p.x * radius, p.y * radius, p.z * radius,
        q.x * radius, q.y * radius, q.z * radius,
        r.x * radius, r.y * radius, r.z * radius,
      );
      continue;
    }
    const pq = p.clone().add(q).normalize();
    const qr = q.clone().add(r).normalize();
    const rp = r.clone().add(p).normalize();
    stack.push([p, pq, rp], [pq, q, qr], [rp, qr, r], [pq, qr, rp]);
  }
}

function makeSurfaceGeometry(outlines, radius, maxPoints = 96) {
  const entries = Array.isArray(outlines) ? outlines : Object.values(outlines || {});
  const vertices = [];
  for (const outline of entries) {
    for (const polygon of getPolygons(outline)) {
      const outerPoints = simplifyRing(polygon[0], maxPoints);
      if (outerPoints.length < 3) continue;
      const outer = unwrapRing(outerPoints);
      const centerLongitude = outer.reduce((sum, point) => sum + point.x, 0) / outer.length;
      const holes = polygon.slice(1).map((ring) => unwrapRing(simplifyRing(ring, maxPoints), centerLongitude)).filter((ring) => ring.length >= 3);
      const contours = [outer, ...holes];
      const triangles = THREE.ShapeUtils.triangulateShape(outer, holes);
      const flat = contours.flat();
      for (const triangle of triangles) {
        const corners = triangle.map((index) => {
          const point = flat[index];
          return pointOnGlobe(point.x, point.y, 1);
        });
        pushSphericalTriangle(vertices, corners[0], corners[1], corners[2], radius);
      }
    }
  }
  if (!vertices.length) return null;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const normals = new Float32Array(vertices.length);
  for (let i = 0; i < vertices.length; i += 3) {
    const length = Math.hypot(vertices[i], vertices[i + 1], vertices[i + 2]) || 1;
    normals[i] = vertices[i] / length;
    normals[i + 1] = vertices[i + 1] / length;
    normals[i + 2] = vertices[i + 2] / length;
  }
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return geometry;
}

function labelFootprint(outline) {
  let footprint = 0;
  for (const polygon of getPolygons(outline)) {
    const ring = polygon[0] || [];
    if (ring.length < 3) continue;
    let minLng = Infinity, maxLng = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const point of ring) {
      if (!Number.isFinite(point[0]) || !Number.isFinite(point[1])) continue;
      minLng = Math.min(minLng, point[0]); maxLng = Math.max(maxLng, point[0]);
      minLat = Math.min(minLat, point[1]); maxLat = Math.max(maxLat, point[1]);
    }
    let lngSpan = maxLng - minLng;
    if (lngSpan > 180) lngSpan = 360 - lngSpan;
    const latSpan = maxLat - minLat;
    footprint += Math.max(0, lngSpan * Math.cos((minLat + maxLat) * Math.PI / 360) * latSpan);
  }
  return footprint;
}

function angularDistanceDegrees(a, b) {
  if (!a || !b) return 180;
  const toRadians = Math.PI / 180;
  const latA = a[0] * toRadians, latB = b[0] * toRadians;
  const deltaLng = (a[1] - b[1]) * toRadians;
  const cosine = Math.sin(latA) * Math.sin(latB) + Math.cos(latA) * Math.cos(latB) * Math.cos(deltaLng);
  return Math.acos(Math.max(-1, Math.min(1, cosine))) / toRadians;
}

function makeStars() {
  const points = [];
  for (let i = 0; i < 110; i++) {
    const theta = Math.random() * Math.PI * 2;
    const y = Math.random() * 2 - 1;
    const radius = 2.9 + Math.random() * 1.3;
    const planar = Math.sqrt(1 - y * y);
    points.push(radius * planar * Math.cos(theta), radius * y, radius * planar * Math.sin(theta));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  const material = new THREE.PointsMaterial({ color: 0xb6d7eb, size: 0.016, transparent: true, opacity: 0.5, sizeAttenuation: true });
  return new THREE.Points(geometry, material);
}

export function mountWorldGlobe(host, mapType = 'world') {
  if (!host) return { focus() {}, dispose() {} };

  const source = mapType === 'states' ? window.US_OUTLINES : window.WORLD_OUTLINES;
  const outlineEntries = Object.values(source || {});
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power', depth: true, stencil: false });
  } catch {
    host.classList.add('world-globe-fallback');
    return { focus() {}, dispose() { host.classList.remove('world-globe-fallback'); } };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  const labelLayer = document.createElement('div');
  labelLayer.className = 'world-label-layer';
  labelLayer.setAttribute('aria-hidden', 'true');
  host.appendChild(labelLayer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 30);
  camera.position.set(0, 0, 4.25);
  scene.add(new THREE.HemisphereLight(0xc9e8f4, 0x061126, 0.66));
  const keyLight = new THREE.DirectionalLight(0xffe6c5, 2.1);
  keyLight.position.set(-3.2, 2.8, 4.5);
  scene.add(keyLight);

  const stars = makeStars();
  scene.add(stars);
  const globe = new THREE.Group();
  scene.add(globe);

  const sphereGeometry = new THREE.SphereGeometry(1, 36, 26);
  const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x0b3156, roughness: 0.34, metalness: 0.2 });
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  globe.add(sphere);

  const landGeometry = makeSurfaceGeometry(outlineEntries, 1.004, 96);
  const landMaterial = new THREE.MeshStandardMaterial({ color: 0xf1e7d1, roughness: 0.82, metalness: 0.01, side: THREE.DoubleSide });
  const land = landGeometry ? new THREE.Mesh(landGeometry, landMaterial) : null;
  if (land) globe.add(land);

  const graticulePoints = [];
  const addGraticulePoint = (lng, lat) => {
    const point = pointOnGlobe(lng, lat, 1.002);
    graticulePoints.push(point.x, point.y, point.z);
  };
  for (let lat = -60; lat <= 60; lat += 30) {
    for (let lng = -180; lng < 180; lng += 12) {
      addGraticulePoint(lng, lat);
      addGraticulePoint(lng + 12, lat);
    }
  }
  for (let lng = -180; lng < 180; lng += 30) {
    for (let lat = -84; lat < 84; lat += 8) {
      addGraticulePoint(lng, lat);
      addGraticulePoint(lng, lat + 8);
    }
  }
  const graticuleGeometry = new THREE.BufferGeometry();
  graticuleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(graticulePoints, 3));
  const graticuleMaterial = new THREE.LineBasicMaterial({ color: 0x8ec9dc, transparent: true, opacity: 0.035, depthWrite: false });
  const graticule = new THREE.LineSegments(graticuleGeometry, graticuleMaterial);
  globe.add(graticule);

  const outlineGeometry = makeLines(outlineEntries, 1.008, mapType === 'states' ? 14000 : 18000);
  const outlineMaterial = new THREE.LineBasicMaterial({ color: 0x23465d, transparent: true, opacity: 0.82, depthWrite: false });
  const outlines = new THREE.LineSegments(outlineGeometry, outlineMaterial);
  globe.add(outlines);

  const atmosphereGeometry = new THREE.SphereGeometry(1.075, 28, 20);
  const atmosphereMaterial = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 0.8 } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewPosition = -viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        float facing = max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
        float rim = pow(1.0 - facing, 2.0);
        float glow = smoothstep(0.0, 0.92, rim) * uOpacity;
        gl_FragColor = vec4(0.08, 0.34, 0.66, glow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    side: THREE.FrontSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
  globe.add(atmosphere);

  const targetLineMaterial = new THREE.LineBasicMaterial({ color: 0xffd783, transparent: true, opacity: 0.98, depthWrite: false, blending: THREE.AdditiveBlending });
  const targetFillMaterial = new THREE.MeshStandardMaterial({ color: 0xf2ad36, emissive: 0x8f4e05, emissiveIntensity: 0.32, roughness: 0.56, metalness: 0.03, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
  let targetLines = null;
  let targetFill = null;
  let labels = [];
  let viewportWidth = 1;
  let viewportHeight = 1;

  const resize = () => {
    if (!host.isConnected) return;
    const bounds = host.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width));
    const height = Math.max(1, Math.round(bounds.height));
    viewportWidth = width;
    viewportHeight = height;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  observer?.observe(host);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  let focusStart = performance.now();
  let focusDuration = 820;
  let focusFromRotation = globe.quaternion.clone();
  let focusToRotation = globe.quaternion.clone();
  let focusFromZoom = camera.position.z;
  let focusToZoom = camera.position.z;
  let animationFrame = 0;
  let lastTime = performance.now();
  let disposed = false;

  const easeOutQuart = (value) => {
    const t = Math.max(0, Math.min(1, value));
    return 1 - Math.pow(1 - t, 4);
  };
  const clearLabels = () => {
    labels = [];
    labelLayer.replaceChildren();
  };
  const setLabels = (neighbors, enabled, targetCenter) => {
    clearLabels();
    if (!enabled || !Array.isArray(neighbors)) return;
    const candidates = neighbors
      .filter((item) => item?.name && item?.outline?.c)
      .map((item) => ({ ...item, distance: angularDistanceDegrees(targetCenter, item.outline.c), footprint: labelFootprint(item.outline) }))
      .filter((item) => item.distance <= 88)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 8);
    labels = candidates.map((item) => {
      const element = document.createElement('span');
      element.className = 'world-globe-label';
      element.textContent = item.name;
      const opacity = Math.min(0.82, 0.18 + Math.sqrt(Math.max(0, item.footprint)) * 0.12);
      element.style.opacity = String(opacity);
      labelLayer.appendChild(element);
      return { element, outline: item.outline, name: item.name, opacity };
    });
  };

  const focus = (index = 0, targetOutline = null, neighbors = [], showLabels = true) => {
    focusStart = performance.now();
    focusDuration = 820;
    focusFromRotation.copy(globe.quaternion);
    focusFromZoom = camera.position.z;
    const center = targetOutline?.c;
    if (Array.isArray(center) && Number.isFinite(center[0]) && Number.isFinite(center[1])) {
      const longitudeRotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -center[1] * Math.PI / 180);
      const latitudeRotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), center[0] * Math.PI / 180);
      focusToRotation.copy(latitudeRotation.multiply(longitudeRotation));
    } else {
      focusToRotation.copy(globe.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), index % 2 ? 0.6 : -0.6));
    }
    focusToZoom = targetOutline?.name === 'Tuvalu' || targetOutline?.code === 'TV' ? 2.9 : 2.62;
    setLabels(neighbors, showLabels, center);

    if (targetLines) {
      globe.remove(targetLines);
      targetLines.geometry.dispose();
      targetLines = null;
    }
    if (targetFill) {
      globe.remove(targetFill);
      targetFill.geometry.dispose();
      targetFill = null;
    }
    if (targetOutline) {
      const geometry = makeLines([targetOutline], 1.014, 2400);
      targetLines = new THREE.LineSegments(geometry, targetLineMaterial);
      const isTuvaluMarker = targetOutline.name === 'Tuvalu' || targetOutline.code === 'TV';
      if (!isTuvaluMarker) {
        const fillGeometry = makeSurfaceGeometry([targetOutline], 1.011, 180);
        if (fillGeometry) {
          targetFill = new THREE.Mesh(fillGeometry, targetFillMaterial);
          globe.add(targetFill);
        }
      }
      globe.add(targetLines);
    }
  };

  const updateLabels = () => {
    if (!labels.length) return;
    camera.updateMatrixWorld();
    const placed = [];
    for (const label of labels) {
      const center = label.outline.c;
      const point = pointOnGlobe(center[1], center[0], 1.016).applyQuaternion(globe.quaternion);
      if (point.z < 0.03) {
        label.element.style.display = 'none';
        continue;
      }
      const projected = point.project(camera);
      if (projected.x < -0.95 || projected.x > 0.95 || projected.y < -0.95 || projected.y > 0.95) {
        label.element.style.display = 'none';
        continue;
      }
      const x = (projected.x + 1) * viewportWidth * 0.5;
      const y = (1 - projected.y) * viewportHeight * 0.5;
      const width = Math.min(96, 15 + label.name.length * 5.2);
      const crowded = placed.some((other) => Math.abs(x - other.x) < (width + other.width) * 0.5 + 5 && Math.abs(y - other.y) < 19);
      if (crowded) {
        label.element.style.display = 'none';
        continue;
      }
      label.element.style.display = 'block';
      label.element.style.left = `${x}px`;
      label.element.style.top = `${y}px`;
      placed.push({ x, y, width });
    }
  };

  const render = (now) => {
    if (disposed) return;
    const delta = Math.min(0.04, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    const progress = Math.max(0, Math.min(1, (now - focusStart) / focusDuration));
    if (progress < 1) {
      const eased = easeOutQuart(progress);
      globe.quaternion.copy(focusFromRotation).slerp(focusToRotation, eased);
      camera.position.z = focusFromZoom + (focusToZoom - focusFromZoom) * eased;
    } else {
      const spinRamp = Math.min(1, Math.max(0, (now - focusStart - focusDuration) / 520));
      const spinEase = 1 - Math.pow(1 - spinRamp, 3);
      globe.rotateY(delta * 0.018 * spinEase);
      camera.position.z += (focusToZoom - camera.position.z) * (1 - Math.exp(-delta * 5.2));
    }
    const pulse = Math.sin(now * 0.0019);
    targetFillMaterial.opacity = 0.88 + pulse * 0.075;
    targetFillMaterial.emissiveIntensity = 0.28 + (pulse + 1) * 0.11;
    targetLineMaterial.opacity = 0.9 + pulse * 0.1;
    atmosphereMaterial.uniforms.uOpacity.value = 0.78 + Math.sin(now * 0.00125) * 0.1;
    updateLabels();
    renderer.render(scene, camera);
    animationFrame = requestAnimationFrame(render);
  };

  focus(0, null, [], false);
  animationFrame = requestAnimationFrame(render);

  return {
    focus,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      clearLabels();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      if (landGeometry) landGeometry.dispose();
      landMaterial.dispose();
      graticuleGeometry.dispose();
      graticuleMaterial.dispose();
      outlineGeometry.dispose();
      outlineMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      targetLineMaterial.dispose();
      targetFillMaterial.dispose();
      if (targetLines) targetLines.geometry.dispose();
      if (targetFill) targetFill.geometry.dispose();
      stars.geometry.dispose();
      stars.material.dispose();
      renderer.dispose();
      host.replaceChildren();
    },
  };
}
