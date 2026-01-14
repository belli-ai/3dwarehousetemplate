'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useEffect } from 'react'
import { PointerLockControls } from '@react-three/drei'
import { FIRST_PERSON_SETTINGS } from '@/lib/constants'
import * as THREE from 'three'

type FirstPersonControllerProps = {
  enabled: boolean
  onEnterBuilding?: (buildingId: string) => void
}

export function FirstPersonController({ enabled, onEnterBuilding }: FirstPersonControllerProps) {
  const { camera } = useThree()
  const moveForward = useRef(false)
  const moveBackward = useRef(false)
  const moveLeft = useRef(false)
  const moveRight = useRef(false)
  const canJump = useRef(false)
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())

  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = true
          break
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = true
          break
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = true
          break
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = true
          break
        case 'Space':
          if (canJump.current) {
            velocity.current.y += 10
            canJump.current = false
          }
          break
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = false
          break
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = false
          break
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = false
          break
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = false
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [enabled])

  useFrame((state, delta) => {
    if (!enabled) return

    const speed = FIRST_PERSON_SETTINGS.moveSpeed
    const prevVelocity = velocity.current.clone()

    velocity.current.x -= velocity.current.x * 10.0 * delta
    velocity.current.z -= velocity.current.z * 10.0 * delta
    velocity.current.y -= 9.8 * 100.0 * delta // gravity

    direction.current.z = Number(moveForward.current) - Number(moveBackward.current)
    direction.current.x = Number(moveRight.current) - Number(moveLeft.current)
    direction.current.normalize()

    if (moveForward.current || moveBackward.current) {
      velocity.current.z -= direction.current.z * speed * delta * 100.0
    }
    if (moveLeft.current || moveRight.current) {
      velocity.current.x -= direction.current.x * speed * delta * 100.0
    }

    // Ground collision
    if (camera.position.y < FIRST_PERSON_SETTINGS.height) {
      velocity.current.y = 0
      camera.position.y = FIRST_PERSON_SETTINGS.height
      canJump.current = true
    }

    camera.translateX(-velocity.current.x * delta)
    camera.translateY(velocity.current.y * delta)
    camera.translateZ(-velocity.current.z * delta)
  })

  if (!enabled) return null

  return (
    <PointerLockControls
      minPolarAngle={FIRST_PERSON_SETTINGS.minPolarAngle}
      maxPolarAngle={FIRST_PERSON_SETTINGS.maxPolarAngle}
    />
  )
}
