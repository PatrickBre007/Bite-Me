import React, { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { 
  OrbitControls, 
  Environment, 
  ContactShadows, 
  Float, 
  MeshDistortMaterial, 
  PerspectiveCamera 
} from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'

const BurgerMasterpiece = () => {
  const groupRef = useRef()
  
  // Rotazione automatica lenta
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15 // Rotazione lenta
    }
  })
  
  // Inizializza con i valori corretti basati sulla dimensione della finestra
  const getInitialScale = () => {
    if (typeof window === 'undefined') return 1.9;
    if (window.innerWidth < 640) return 1.0;
    if (window.innerWidth < 768) return 1.2;
    if (window.innerWidth < 1024) return 1.5;
    return 1.9;
  }

  const getInitialPosition = () => {
    if (typeof window === 'undefined') return [0, -1.6, 0];
    if (window.innerWidth < 640) return [0, -0.8, 0];
    if (window.innerWidth < 768) return [0, -1.0, 0];
    if (window.innerWidth < 1024) return [0, -1.3, 0];
    return [0, -1.6, 0];
  }

  const [scale, setScale] = useState(getInitialScale)
  const [position, setPosition] = useState(getInitialPosition)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setScale(1.0)
        setPosition([0, -0.8, 0])
      } else if (window.innerWidth < 768) {
        setScale(1.2)
        setPosition([0, -1.0, 0])
      } else if (window.innerWidth < 1024) {
        setScale(1.5)
        setPosition([0, -1.3, 0])
      } else {
        setScale(1.9)
        setPosition([0, -1.6, 0])
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* PANE SOTTO - Texture morbida */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[1.1, 1.05, 0.45, 64]} />
        <meshStandardMaterial color="#D2995D" roughness={0.8} />
      </mesh>

      {/* CARNE - Più spessa, scura e "grassa" */}
      <mesh position={[0, 0.48, 0]} castShadow>
        <cylinderGeometry args={[1.08, 1.08, 0.45, 64]} />
        <meshStandardMaterial 
          color="#3A1D11" 
          roughness={0.9} 
          metalness={0.2} 
          emissive="#1A0A05" 
          emissiveIntensity={0.5} 
        />
      </mesh>

      {/* CHEDDAR - Effetto fuso (Physical Material) */}
      <mesh position={[0, 0.7, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <boxGeometry args={[1.95, 0.08, 1.95]} />
        <meshPhysicalMaterial 
          color="#FFB300" 
          roughness={0.2} 
          metalness={0.1}
          clearcoat={1} // Effetto lucido superficie
          emissive="#FF8C00"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* POMODORO - Trasparenza e riflessi specchiati */}
      <group position={[0, 0.82, 0]}>
        {[0.4, -0.4].map((x, i) => (
          <mesh key={i} position={[x, 0, i === 0 ? 0.2 : -0.2]} castShadow>
            <cylinderGeometry args={[0.55, 0.55, 0.15, 32]} />
            <meshPhysicalMaterial 
              color="#FF0000" 
              roughness={0.05} 
              transmission={0.3} // Luce che passa attraverso
              thickness={1}
              ior={1.4} // Indice di rifrazione del succo
            />
          </mesh>
        ))}
      </group>

      {/* LATTUGA - Foglie irregolari e traslucide */}
      <mesh position={[0, 1, 0]} rotation={[-Math.PI / 2.1, 0, 0]} castShadow>
        <planeGeometry args={[2.4, 2.4, 32, 32]} />
        <MeshDistortMaterial 
          color="#5DBB4D" 
          speed={2} 
          distort={0.4} 
          radius={1} 
          side={THREE.DoubleSide} 
          transmission={0.2}
          roughness={0.6}
        />
      </mesh>

      {/* PANE SOPRA - Cupola con semi di sesamo realistici */}
      <group position={[0, 1.1, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[1.15, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#D2995D" roughness={0.7} />
        </mesh>
        
        {/* Semi di Sesamo generati con capsule per realismo */}
        {Array.from({ length: 60 }).map((_, i) => {
          const angle = Math.random() * Math.PI * 2
          const radius = Math.random() * 0.95
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          const y = Math.sqrt(Math.max(0, 1.15 ** 2 - x ** 2 - z ** 2)) - 0.02
          return (
            <mesh key={i} position={[x, y, z]} rotation={[Math.random(), Math.random(), Math.random()]}>
              <capsuleGeometry args={[0.02, 0.04, 4, 8]} />
              <meshStandardMaterial color="#F5EBC3" roughness={0.5} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

export default BurgerMasterpiece

// Componente standalone (opzionale per testing)
export function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'radial-gradient(circle, #222 0%, #000 100%)' }}>
      <Canvas 
        shadows 
        gl={{ 
          antialias: true, 
          toneMapping: THREE.ACESFilmicToneMapping, // Look cinematografico
          outputEncoding: THREE.sRGBEncoding 
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={35} />
        
        {/* Luci da Studio Food */}
        <ambientLight intensity={0.2} />
        <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={3} castShadow />
        <pointLight position={[-5, 2, -2]} color="#FF9000" intensity={2} /> {/* Luce calda di lato */}
        
        <Environment preset="warehouse" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <BurgerMasterpiece />
        </Float>

        <ContactShadows position={[0, -0.82, 0]} opacity={0.7} scale={8} blur={3} far={2} />

        {/* Effetti che danno il tocco finale */}
        <EffectComposer>
          <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.5} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>

        <OrbitControls enableZoom={true} enablePan={false} minPolarAngle={0.5} maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  )
}