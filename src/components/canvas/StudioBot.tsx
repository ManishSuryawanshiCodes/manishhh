import { useEffect, useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import type { ThemeMode } from '../../hooks/useTheme'

export type BotGesture = 'idle' | 'wave' | 'jump' | 'dance' | 'scan' | 'cheer'

export interface BotMotionRef {
  pointerX: number
  pointerY: number
  targetDragX: number
  targetDragY: number
  dragX: number
  dragY: number
  targetRotY: number
  targetRotX: number
  rotY: number
  rotX: number
  isDragging: boolean
}

interface StudioBotProps {
  theme: ThemeMode
  gesture: BotGesture
  gestureTrigger: number
  reducedMotion: boolean
  motionRef: React.MutableRefObject<BotMotionRef>
  onBotClick: () => void
  onGestureComplete: () => void
}

const GESTURE_DURATION = 2.6

export function StudioBot({
  theme,
  gesture,
  gestureTrigger,
  reducedMotion,
  motionRef,
  onBotClick,
  onGestureComplete,
}: StudioBotProps) {
  const rootGroup = useRef<THREE.Group>(null)
  const bodyGroup = useRef<THREE.Group>(null)
  const headGroup = useRef<THREE.Group>(null)
  const leftArmGroup = useRef<THREE.Group>(null)
  const rightArmGroup = useRef<THREE.Group>(null)
  const eyeCarrierRef = useRef<THREE.Group>(null)
  const leftEyeNormalRef = useRef<THREE.Mesh>(null)
  const rightEyeNormalRef = useRef<THREE.Mesh>(null)
  const happyEyesRef = useRef<THREE.Group>(null)
  const starEyesRef = useRef<THREE.Group>(null)
  const eqEyesRef = useRef<THREE.Group>(null)
  const scanBarRef = useRef<THREE.Mesh>(null)
  const holoRingRef = useRef<THREE.Mesh>(null)
  const thrusterRef = useRef<THREE.Mesh>(null)
  const orbitalGroupRef = useRef<THREE.Group>(null)

  const gestureElapsedRef = useRef<number>(0)
  const activeGestureRef = useRef<BotGesture>('idle')
  const blinkCountdownRef = useRef<number>(2.4)
  const blinkProgressRef = useRef<number>(0)
  const spinOffsetRef = useRef<number>(0)
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null)

  // Synchronize prop-triggered gesture into mutable refs without useFrame setState
  useEffect(() => {
    activeGestureRef.current = gesture
    gestureElapsedRef.current = 0
    if (gesture !== 'jump') {
      spinOffsetRef.current = 0
    }
  }, [gesture, gestureTrigger])

  const palette = useMemo(() => {
    const isDark = theme === 'dark'
    return {
      shell: isDark ? '#1D2436' : '#F9F8F5',
      shellRoughness: isDark ? 0.28 : 0.14,
      shellMetalness: isDark ? 0.42 : 0.06,
      shellClearcoat: isDark ? 0.65 : 1.0,
      joint: isDark ? '#475569' : '#CBD5E1',
      visor: '#070A12',
      cobalt: isDark ? '#60A5FA' : '#2563EB',
      indigo: '#6366F1',
      amber: '#F59E0B',
      eyeGlow: isDark ? '#93C5FD' : '#60A5FA',
    }
  }, [theme])

  const eqHeights = useRef<number[]>([1, 1, 1, 1, 1])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = reducedMotion ? 0 : state.clock.elapsedTime
    const m = motionRef.current

    // Exponential damping for drag position and 360 rotation
    const dampFast = 1 - Math.exp(-9 * dt)
    const dampGentle = 1 - Math.exp(-4.5 * dt)

    if (!m.isDragging) {
      // Gently relax stage offset back toward comfortable studio center
      m.targetDragX = THREE.MathUtils.lerp(m.targetDragX, 0, dampGentle * 0.35)
      m.targetDragY = THREE.MathUtils.lerp(m.targetDragY, 0, dampGentle * 0.35)
    }

    m.dragX += (m.targetDragX - m.dragX) * dampFast
    m.dragY += (m.targetDragY - m.dragY) * dampFast
    m.rotY += (m.targetRotY - m.rotY) * dampFast
    m.rotX += (m.targetRotX - m.rotX) * dampFast

    // Advance active gesture timer
    const currentGesture = activeGestureRef.current
    if (currentGesture !== 'idle') {
      gestureElapsedRef.current += dt
      if (gestureElapsedRef.current >= GESTURE_DURATION) {
        activeGestureRef.current = 'idle'
        gestureElapsedRef.current = 0
        spinOffsetRef.current = 0
        onGestureComplete()
      }
    }

    const gTime = gestureElapsedRef.current
    const gNorm = currentGesture === 'idle' ? 0 : Math.min(gTime / GESTURE_DURATION, 1)

    // Natural blink timer
    if (!reducedMotion) {
      blinkCountdownRef.current -= dt
      if (blinkCountdownRef.current <= 0) {
        blinkProgressRef.current += dt * 9.5
        if (blinkProgressRef.current >= Math.PI) {
          blinkProgressRef.current = 0
          blinkCountdownRef.current = 2.8 + ((Math.sin(elapsed * 1.7) + 1) * 0.9)
        }
      }
    }
    const blinkScaleY =
      blinkCountdownRef.current <= 0
        ? Math.max(0.08, 1 - Math.sin(blinkProgressRef.current) * 0.92)
        : 1

    // Target pose variables blended via exponential damping
    let targetBodyY = reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.08
    let targetBodyZ = 0
    let targetHeadX = THREE.MathUtils.clamp(-m.pointerY * 0.22, -0.3, 0.3)
    let targetHeadY = THREE.MathUtils.clamp(m.pointerX * 0.36, -0.5, 0.5)
    let targetHeadZ = THREE.MathUtils.clamp(-m.pointerX * 0.08, -0.14, 0.14)
    let targetLeftArmZ = 0.16 + (reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.05)
    let targetRightArmZ = -0.16 - (reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.05)
    let targetLeftArmX = 0
    let targetRightArmX = 0

    if (currentGesture === 'wave') {
      targetHeadZ = -0.14
      targetRightArmZ = 2.25 + Math.sin(gTime * 11) * 0.35
      targetRightArmX = -0.25
      targetLeftArmZ = 0.24
    } else if (currentGesture === 'jump') {
      const hop = Math.sin(gNorm * Math.PI)
      targetBodyY = hop * 0.62
      spinOffsetRef.current = gNorm * Math.PI * 2
      targetLeftArmZ = 0.85 * hop + 0.2
      targetRightArmZ = -0.85 * hop - 0.2
    } else if (currentGesture === 'dance') {
      targetBodyY = Math.abs(Math.sin(gTime * 7.5)) * 0.18
      targetBodyZ = Math.sin(gTime * 3.75) * 0.14
      targetHeadZ = Math.sin(gTime * 3.75) * 0.16
      targetLeftArmZ = 0.55 + Math.sin(gTime * 7.5) * 0.65
      targetRightArmZ = -0.55 + Math.sin(gTime * 7.5) * 0.65
      targetLeftArmX = Math.cos(gTime * 7.5) * 0.35
      targetRightArmX = -Math.cos(gTime * 7.5) * 0.35
    } else if (currentGesture === 'scan') {
      targetHeadZ = 0.18
      targetHeadY = Math.sin(gTime * 3.2) * 0.34
      targetRightArmZ = -0.85
      targetRightArmX = -0.55
      targetLeftArmZ = 0.22
    } else if (currentGesture === 'cheer') {
      const bounce = Math.abs(Math.sin(gTime * 6.5))
      targetBodyY = bounce * 0.32
      targetLeftArmZ = 2.35 + Math.sin(gTime * 10) * 0.18
      targetRightArmZ = -2.35 - Math.sin(gTime * 10) * 0.18
    }

    if (rootGroup.current) {
      rootGroup.current.position.x = m.dragX
      rootGroup.current.position.y = m.dragY
      rootGroup.current.rotation.y = m.rotY + spinOffsetRef.current
      rootGroup.current.rotation.x = m.rotX
    }

    if (bodyGroup.current) {
      bodyGroup.current.position.y = THREE.MathUtils.damp(
        bodyGroup.current.position.y,
        targetBodyY,
        10,
        dt,
      )
      bodyGroup.current.rotation.z = THREE.MathUtils.damp(
        bodyGroup.current.rotation.z,
        targetBodyZ,
        10,
        dt,
      )
    }

    if (headGroup.current) {
      headGroup.current.rotation.x = THREE.MathUtils.damp(
        headGroup.current.rotation.x,
        targetHeadX,
        9,
        dt,
      )
      headGroup.current.rotation.y = THREE.MathUtils.damp(
        headGroup.current.rotation.y,
        targetHeadY,
        9,
        dt,
      )
      headGroup.current.rotation.z = THREE.MathUtils.damp(
        headGroup.current.rotation.z,
        targetHeadZ,
        9,
        dt,
      )
    }

    if (leftArmGroup.current) {
      leftArmGroup.current.rotation.z = THREE.MathUtils.damp(
        leftArmGroup.current.rotation.z,
        targetLeftArmZ,
        11,
        dt,
      )
      leftArmGroup.current.rotation.x = THREE.MathUtils.damp(
        leftArmGroup.current.rotation.x,
        targetLeftArmX,
        11,
        dt,
      )
    }

    if (rightArmGroup.current) {
      rightArmGroup.current.rotation.z = THREE.MathUtils.damp(
        rightArmGroup.current.rotation.z,
        targetRightArmZ,
        11,
        dt,
      )
      rightArmGroup.current.rotation.x = THREE.MathUtils.damp(
        rightArmGroup.current.rotation.x,
        targetRightArmX,
        11,
        dt,
      )
    }

    // Cursor tracking inside the OLED visor
    if (eyeCarrierRef.current) {
      const targetEyeX = THREE.MathUtils.clamp(m.pointerX * 0.085, -0.09, 0.09)
      const targetEyeY = THREE.MathUtils.clamp(m.pointerY * 0.055, -0.06, 0.06)
      eyeCarrierRef.current.position.x = THREE.MathUtils.damp(
        eyeCarrierRef.current.position.x,
        targetEyeX,
        12,
        dt,
      )
      eyeCarrierRef.current.position.y = THREE.MathUtils.damp(
        eyeCarrierRef.current.position.y,
        targetEyeY,
        12,
        dt,
      )
    }

    // Switch OLED visor expression cleanly via visibility + scale
    const showNormal = currentGesture === 'idle'
    const showHappy = currentGesture === 'wave'
    const showStars = currentGesture === 'jump' || currentGesture === 'cheer'
    const showEq = currentGesture === 'dance'
    const showScan = currentGesture === 'scan'

    if (leftEyeNormalRef.current && rightEyeNormalRef.current) {
      leftEyeNormalRef.current.visible = showNormal
      rightEyeNormalRef.current.visible = showNormal
      leftEyeNormalRef.current.scale.y = blinkScaleY
      rightEyeNormalRef.current.scale.y = blinkScaleY
    }

    if (happyEyesRef.current) {
      happyEyesRef.current.visible = showHappy
    }

    if (starEyesRef.current) {
      starEyesRef.current.visible = showStars
      const pulse = 1 + Math.sin(gTime * 12) * 0.14
      starEyesRef.current.scale.setScalar(pulse)
    }

    if (eqEyesRef.current) {
      eqEyesRef.current.visible = showEq
      eqEyesRef.current.children.forEach((child, idx) => {
        const targetH = 0.45 + Math.abs(Math.sin(gTime * 12 + idx * 0.9)) * 1.15
        eqHeights.current[idx] = THREE.MathUtils.damp(eqHeights.current[idx], targetH, 16, dt)
        child.scale.y = eqHeights.current[idx]
      })
    }

    if (scanBarRef.current) {
      scanBarRef.current.visible = showScan
      scanBarRef.current.position.y = Math.sin(gTime * 5.2) * 0.19
    }

    if (holoRingRef.current) {
      holoRingRef.current.visible = showScan
      holoRingRef.current.position.y = Math.sin(gTime * 4.2) * 0.85
      holoRingRef.current.rotation.z = gTime * 2.2
    }

    if (thrusterRef.current) {
      const pulse = 1 + Math.sin(elapsed * 5.5) * 0.08
      thrusterRef.current.scale.set(pulse, pulse, 1)
    }

    if (orbitalGroupRef.current && !reducedMotion) {
      orbitalGroupRef.current.rotation.y = elapsed * 0.28
    }
  })

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY }
  }

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    const down = pointerDownPosRef.current
    pointerDownPosRef.current = null
    if (!down) return
    const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y)
    if (dist < 6) {
      e.stopPropagation()
      onBotClick()
    }
  }

  return (
    <group
      ref={rootGroup}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerOver={() => {
        document.body.style.cursor = 'grab'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <group ref={bodyGroup}>
        {/* Articulated Head */}
        <group ref={headGroup} position={[0, 0.56, 0]}>
          <RoundedBox args={[1.42, 0.96, 0.98]} radius={0.32} smoothness={5}>
            <meshPhysicalMaterial
              color={palette.shell}
              roughness={palette.shellRoughness}
              metalness={palette.shellMetalness}
              clearcoat={palette.shellClearcoat}
              clearcoatRoughness={0.08}
            />
          </RoundedBox>

          {/* Curved Dark Glass Visor */}
          <RoundedBox
            args={[1.16, 0.66, 0.16]}
            radius={0.14}
            smoothness={4}
            position={[0, 0, 0.44]}
          >
            <meshPhysicalMaterial
              color={palette.visor}
              roughness={0.04}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.04}
            />
          </RoundedBox>

          {/* Live Expressive OLED Visor Face */}
          <group ref={eyeCarrierRef} position={[0, 0, 0.53]}>
            {/* Idle Rounded Eyes */}
            <mesh ref={leftEyeNormalRef} position={[-0.24, 0.02, 0]}>
              <capsuleGeometry args={[0.068, 0.13, 8, 16]} />
              <meshBasicMaterial color={palette.eyeGlow} toneMapped={false} />
            </mesh>
            <mesh ref={rightEyeNormalRef} position={[0.24, 0.02, 0]}>
              <capsuleGeometry args={[0.068, 0.13, 8, 16]} />
              <meshBasicMaterial color={palette.eyeGlow} toneMapped={false} />
            </mesh>

            {/* Wave Happy Crescent Eyes */}
            <group ref={happyEyesRef} visible={false}>
              <mesh position={[-0.24, 0.01, 0]} rotation={[0, 0, Math.PI]}>
                <torusGeometry args={[0.1, 0.028, 10, 24, Math.PI]} />
                <meshBasicMaterial color={palette.amber} toneMapped={false} />
              </mesh>
              <mesh position={[0.24, 0.01, 0]} rotation={[0, 0, Math.PI]}>
                <torusGeometry args={[0.1, 0.028, 10, 24, Math.PI]} />
                <meshBasicMaterial color={palette.amber} toneMapped={false} />
              </mesh>
            </group>

            {/* Jump & Cheer Sparkle Star Eyes */}
            <group ref={starEyesRef} visible={false}>
              <mesh position={[-0.24, 0.02, 0]} rotation={[0, 0, Math.PI / 4]}>
                <octahedronGeometry args={[0.11, 0]} />
                <meshBasicMaterial color={palette.amber} toneMapped={false} />
              </mesh>
              <mesh position={[0.24, 0.02, 0]} rotation={[0, 0, Math.PI / 4]}>
                <octahedronGeometry args={[0.11, 0]} />
                <meshBasicMaterial color={palette.amber} toneMapped={false} />
              </mesh>
            </group>

            {/* Dance Equalizer Pulse */}
            <group ref={eqEyesRef} visible={false}>
              {[-0.32, -0.16, 0, 0.16, 0.32].map((xPos, i) => (
                <mesh key={xPos} position={[xPos, 0, 0]}>
                  <boxGeometry args={[0.07, 0.22, 0.02]} />
                  <meshBasicMaterial
                    color={i % 2 === 0 ? palette.eyeGlow : palette.amber}
                    toneMapped={false}
                  />
                </mesh>
              ))}
            </group>

            {/* AI Scan Laser Line */}
            <mesh ref={scanBarRef} visible={false}>
              <boxGeometry args={[0.84, 0.045, 0.02]} />
              <meshBasicMaterial color={palette.amber} toneMapped={false} />
            </mesh>
          </group>

          {/* Left & Right Ear Pods + Glowing Antenna Beacons */}
          <group position={[-0.75, 0.04, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />
              <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
            </mesh>
            <mesh position={[-0.04, 0.28, 0]}>
              <cylinderGeometry args={[0.024, 0.024, 0.28, 12]} />
              <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
            </mesh>
            <mesh position={[-0.04, 0.44, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshBasicMaterial color={palette.cobalt} toneMapped={false} />
            </mesh>
          </group>

          <group position={[0.75, 0.04, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />
              <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
            </mesh>
            <mesh position={[0.04, 0.28, 0]}>
              <cylinderGeometry args={[0.024, 0.024, 0.28, 12]} />
              <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
            </mesh>
            <mesh position={[0.04, 0.44, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshBasicMaterial color={palette.amber} toneMapped={false} />
            </mesh>
          </group>
        </group>

        {/* Neck Articulation Collar */}
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.18, 24]} />
          <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.26} />
        </mesh>

        {/* Sculpted Torso */}
        <group position={[0, -0.52, 0]}>
          <RoundedBox args={[0.98, 0.84, 0.72]} radius={0.26} smoothness={5}>
            <meshPhysicalMaterial
              color={palette.shell}
              roughness={palette.shellRoughness}
              metalness={palette.shellMetalness}
              clearcoat={palette.shellClearcoat}
              clearcoatRoughness={0.08}
            />
          </RoundedBox>

          {/* Chest Telemetry Core */}
          <mesh position={[0, 0.06, 0.37]}>
            <torusGeometry args={[0.13, 0.022, 12, 32]} />
            <meshBasicMaterial color={palette.cobalt} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.06, 0.365]}>
            <circleGeometry args={[0.07, 24]} />
            <meshBasicMaterial color={palette.amber} toneMapped={false} />
          </mesh>

          {/* Bottom Hover Thruster Ring */}
          <mesh ref={thrusterRef} position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.3, 0.032, 12, 36]} />
            <meshBasicMaterial color={palette.cobalt} toneMapped={false} />
          </mesh>
        </group>

        {/* Left Floating Arm */}
        <group ref={leftArmGroup} position={[-0.72, -0.34, 0]}>
          <mesh>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.25} />
          </mesh>
          <RoundedBox args={[0.2, 0.56, 0.2]} radius={0.09} smoothness={4} position={[0, -0.34, 0]}>
            <meshPhysicalMaterial
              color={palette.shell}
              roughness={palette.shellRoughness}
              metalness={palette.shellMetalness}
              clearcoat={palette.shellClearcoat}
              clearcoatRoughness={0.08}
            />
          </RoundedBox>
          <mesh position={[0, -0.66, 0]}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
          </mesh>
        </group>

        {/* Right Floating Arm */}
        <group ref={rightArmGroup} position={[0.72, -0.34, 0]}>
          <mesh>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.25} />
          </mesh>
          <RoundedBox args={[0.2, 0.56, 0.2]} radius={0.09} smoothness={4} position={[0, -0.34, 0]}>
            <meshPhysicalMaterial
              color={palette.shell}
              roughness={palette.shellRoughness}
              metalness={palette.shellMetalness}
              clearcoat={palette.shellClearcoat}
              clearcoatRoughness={0.08}
            />
          </RoundedBox>
          <mesh position={[0, -0.66, 0]}>
            <sphereGeometry args={[0.095, 16, 16]} />
            <meshStandardMaterial color={palette.joint} metalness={0.85} roughness={0.24} />
          </mesh>
        </group>

        {/* AI Scan Holographic Ring Sweep */}
        <mesh ref={holoRingRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.08, 0.018, 10, 64]} />
          <meshBasicMaterial color={palette.cobalt} transparent opacity={0.85} toneMapped={false} />
        </mesh>
      </group>

      {/* Subtle Floating Glass & Metallic Orbital Chips */}
      <group ref={orbitalGroupRef}>
        <mesh position={[-1.48, 0.72, -0.35]} rotation={[0.4, 0.6, 0.2]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshPhysicalMaterial
            color={palette.cobalt}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh position={[1.45, 0.42, 0.28]} rotation={[0.2, 0.4, 0.6]}>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
          <meshPhysicalMaterial
            color={palette.amber}
            roughness={0.12}
            metalness={0.3}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[1.18, -0.78, -0.45]} rotation={[0.7, 0.2, 0.3]}>
          <octahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial color={palette.indigo} metalness={0.75} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}
