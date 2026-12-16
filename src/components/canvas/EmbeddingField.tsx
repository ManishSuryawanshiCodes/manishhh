import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { embeddingState } from './embeddingState'

interface EmbeddingFieldProps {
  isCompact: boolean
  reducedMotion: boolean
}

const vertexShader = /* glsl */ `
attribute vec3 aNoise;
attribute float aSeed;
attribute float aCluster;

uniform float uTime;
uniform float uAssemble;
uniform float uScrollProgress;
uniform float uActiveCluster;
uniform float uClusterFocus;
uniform vec3 uPointerWorld;
uniform float uPixelRatio;
uniform float uReducedMotion;

varying float vRepulse;
varying float vSeed;
varying float vClusterGlow;

void main() {
  vSeed = aSeed;

  // Assemble from initial noise scatter into structured latent clusters
  vec3 pos = mix(aNoise, position, uAssemble);

  // Gentle organic curl-like drift (frozen under reduced motion)
  float motionMask = 1.0 - uReducedMotion;
  float phase = aSeed * 6.2831853 + uTime * 0.35;
  pos.x += sin(phase + pos.y * 0.85) * 0.06 * motionMask;
  pos.y += cos(phase * 0.85 + pos.z * 0.85) * 0.06 * motionMask;
  pos.z += sin(phase * 0.7 + pos.x * 0.85) * 0.05 * motionMask;

  // Scroll-progress uniform opens latent space smoothly across sections
  float expand = 1.0 + uScrollProgress * 0.28;
  pos.xy *= expand;
  pos.z += uScrollProgress * 1.15;

  // Soft cursor repulsion + ember proximity field in XY plane
  vec2 deltaXY = pos.xy - uPointerWorld.xy;
  float dist = length(deltaXY);
  float radius = 1.85;
  float repulse = (1.0 - smoothstep(0.0, radius, dist)) * motionMask;
  vec2 pushDir = dist > 0.0001 ? deltaXY / dist : vec2(0.0, 1.0);

  pos.xy += pushDir * (repulse * 0.42);
  pos.z -= repulse * 0.38;

  vRepulse = repulse;

  // Subtle highlight shift across semantic clusters as scroll or pinned cluster advances
  float activeCenter = mix(uScrollProgress * 5.0, uActiveCluster, uClusterFocus);
  vClusterGlow = exp(-pow(aCluster - activeCenter, 2.0) * 0.85);

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float depthScale = 5.4 / max(-mvPosition.z, 1.4);
  float baseSize = (1.45 + aSeed * 2.15 + repulse * 1.35) * uPixelRatio;
  gl_PointSize = clamp(baseSize * depthScale, 1.2, 6.2 * uPixelRatio);
}
`

const fragmentShader = /* glsl */ `
uniform vec3 uBoneColor;
uniform vec3 uEmberColor;

varying float vRepulse;
varying float vSeed;
varying float vClusterGlow;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;

  float alphaFalloff = smoothstep(0.5, 0.06, dist);
  float emberMix = clamp(vRepulse * 1.15 + vClusterGlow * 0.22 * step(0.84, vSeed), 0.0, 1.0);

  vec3 color = mix(uBoneColor, uEmberColor, emberMix);
  float baseAlpha = 0.16 + vSeed * 0.22 + vClusterGlow * 0.12 + vRepulse * 0.45;

  gl_FragColor = vec4(color, alphaFalloff * baseAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

// Deterministic PRNG so layout is consistent without Math.random churn
function mulberry32(seed: number) {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function EmbeddingField({ isCompact, reducedMotion }: EmbeddingFieldProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const pointerWorldRef = useRef(new THREE.Vector3(99, 99, 0))

  const pointCount = isCompact ? 8000 : 45000

  const clusterCenters = useMemo<[number, number, number][]>(
    () =>
      isCompact
        ? [
            [0.0, 0.25, -0.4],
            [-0.8, -0.4, -1.2],
            [0.9, 0.3, -2.0],
            [-0.7, 0.6, -2.8],
            [0.8, -0.5, -3.6],
            [0.0, 0.1, -4.4],
          ]
        : [
            [1.65, 0.08, 0.0],
            [-1.35, -0.35, -1.1],
            [1.45, 0.45, -2.2],
            [-1.55, 0.55, -3.3],
            [1.25, -0.45, -4.3],
            [0.15, 0.12, -5.2],
          ],
    [isCompact],
  )

  const geometry = useMemo(() => {
    const rand = mulberry32(421831)
    const positions = new Float32Array(pointCount * 3)
    const noise = new Float32Array(pointCount * 3)
    const seeds = new Float32Array(pointCount)
    const clusters = new Float32Array(pointCount)

    for (let i = 0; i < pointCount; i++) {
      const i3 = i * 3
      const clusterIdx = i < pointCount * 0.42 ? 0 : (i % 5) + 1
      const [cx, cy, cz] = clusterCenters[clusterIdx]

      // Gaussian-like spherical distribution using Box-Muller approximation
      const u1 = Math.max(rand(), 1e-4)
      const u2 = rand()
      const u3 = rand()
      const rMag = Math.sqrt(-2.0 * Math.log(u1)) * 0.58
      const theta = u2 * Math.PI * 2
      const phi = Math.acos(2 * u3 - 1)

      let px = cx + rMag * Math.sin(phi) * Math.cos(theta) * (clusterIdx === 0 ? 1.45 : 1.1)
      let py = cy + rMag * Math.sin(phi) * Math.sin(theta) * (clusterIdx === 0 ? 1.15 : 0.95)
      let pz = cz + rMag * Math.cos(phi) * 0.85

      // Add loose toroidal ring structure to cluster 0 (Hero focal manifold)
      if (clusterIdx === 0 && i % 3 === 0) {
        const ringAngle = rand() * Math.PI * 2
        const ringRadius = 1.35 + (rand() - 0.5) * 0.45
        px = cx + Math.cos(ringAngle) * ringRadius
        py = cy + Math.sin(ringAngle) * ringRadius * 0.72
        pz = cz + (rand() - 0.5) * 0.55
      }

      positions[i3] = px
      positions[i3 + 1] = py
      positions[i3 + 2] = pz

      // Scattered noise start positions
      noise[i3] = (rand() - 0.5) * 9.5
      noise[i3 + 1] = (rand() - 0.5) * 6.5
      noise[i3 + 2] = (rand() - 0.5) * 6.5

      seeds[i] = rand()
      clusters[i] = clusterIdx
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aNoise', new THREE.BufferAttribute(noise, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    geo.setAttribute('aCluster', new THREE.BufferAttribute(clusters, 1))
    return geo
  }, [clusterCenters, pointCount])

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAssemble: { value: reducedMotion ? 1.0 : 0.0 },
      uScrollProgress: { value: 0 },
      uActiveCluster: { value: 0 },
      uClusterFocus: { value: 0 },
      uPointerWorld: { value: new THREE.Vector3(99, 99, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uBoneColor: { value: new THREE.Color('#EDEAE3') },
      uEmberColor: { value: new THREE.Color('#FF5B2E') },
    }),
    [reducedMotion],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const assembleRef = useRef(reducedMotion ? 1 : 0)
  const frameCounterRef = useRef({ frames: 0, elapsed: 0 })

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const damp = 1 - Math.exp(-6.5 * dt)

    embeddingState.scrollProgress +=
      (embeddingState.targetScroll - embeddingState.scrollProgress) * damp
    embeddingState.clusterFocus +=
      (embeddingState.targetClusterFocus - embeddingState.clusterFocus) * damp
    embeddingState.pointerX +=
      (embeddingState.targetPointerX - embeddingState.pointerX) * damp
    embeddingState.pointerY +=
      (embeddingState.targetPointerY - embeddingState.pointerY) * damp

    if (!reducedMotion && assembleRef.current < 1) {
      assembleRef.current = Math.min(assembleRef.current + dt * 0.9, 1)
    }
    const easedAssemble = 1 - Math.pow(1 - assembleRef.current, 3)

    const mat = materialRef.current
    if (mat) {
      mat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime
      mat.uniforms.uAssemble.value = reducedMotion ? 1.0 : easedAssemble
      mat.uniforms.uScrollProgress.value = embeddingState.scrollProgress
      mat.uniforms.uActiveCluster.value = embeddingState.activeCluster
      mat.uniforms.uClusterFocus.value = embeddingState.clusterFocus
      mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
      mat.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0

      const worldX = embeddingState.pointerX * (state.viewport.width * 0.5)
      const worldY = embeddingState.pointerY * (state.viewport.height * 0.5)
      pointerWorldRef.current.set(worldX, worldY, 0)
      ;(mat.uniforms.uPointerWorld.value as THREE.Vector3).copy(pointerWorldRef.current)
    }

    // Drift camera through general scroll path and blend toward active project cluster when pinned
    const s = embeddingState.scrollProgress
    const activeIdx = Math.min(Math.max(Math.round(embeddingState.activeCluster), 0), 5)
    const [cx, cy, cz] = clusterCenters[activeIdx]

    const scrollCamX = THREE.MathUtils.lerp(0, isCompact ? 0 : -0.45, s)
    const scrollCamY = THREE.MathUtils.lerp(0, -0.25, s)
    const scrollCamZ = THREE.MathUtils.lerp(5.4, 3.6, s)

    const focus = embeddingState.clusterFocus
    const targetCamX =
      THREE.MathUtils.lerp(scrollCamX, cx * 0.35, focus) + embeddingState.pointerX * 0.14
    const targetCamY =
      THREE.MathUtils.lerp(scrollCamY, cy * 0.35, focus) + embeddingState.pointerY * 0.1
    const targetCamZ = THREE.MathUtils.lerp(scrollCamZ, cz + 4.1, focus)

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetCamX, 5, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetCamY, 5, dt)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetCamZ, 5, dt)

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.018 + s * 0.25
    }

    // Lightweight FPS telemetry probe updated every 500ms without React re-renders
    const counter = frameCounterRef.current
    counter.frames += 1
    counter.elapsed += delta
    if (counter.elapsed >= 0.5) {
      const fps = Math.round(counter.frames / counter.elapsed)
      ;(window as unknown as Record<string, unknown>).__EMBEDDING_PERF__ = {
        fps,
        points: pointCount,
        drawCalls: state.gl.info.render.calls,
        dpr: state.gl.getPixelRatio(),
        reducedMotion,
        isCompact,
      }
      counter.frames = 0
      counter.elapsed = 0
    }
  })

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={initialUniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
