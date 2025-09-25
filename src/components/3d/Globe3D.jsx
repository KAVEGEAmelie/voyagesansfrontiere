// components/3D/Globe3D.jsx
import { useRef, useState, useMemo, useFrame } from '@react-three/fiber'
import { Canvas, useFrame as useFrameR3F } from '@react-three/fiber'
import { Sphere, OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'

// Composant des connexions entre points
const ConnectionLines = ({ points }) => {
  const linesRef = useRef()
  
  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = []
    
    points.forEach((point, i) => {
      points.forEach((otherPoint, j) => {
        if (i !== j && Math.random() > 0.7) {
          positions.push(point.x, point.y, point.z)
          positions.push(otherPoint.x, otherPoint.y, otherPoint.z)
        }
      })
    })
    
    geometry.setAttribute('position', new THREE.Float32Array(positions), 3)
    return geometry
  }, [points])

  useFrameR3F(() => {
    if (linesRef.current) {
      linesRef.current.rotation.y += 0.001
    }
  })

  return (
    <lineSegments ref={linesRef} geometry={lineGeometry}>
      <lineBasicMaterial color="#00f5ff" opacity={0.3} transparent />
    </lineSegments>
  )
}

// Points de connexion sur le globe
const GlobePoints = ({ onPointClick }) => {
  const groupRef = useRef()
  
  const points = useMemo(() => [
    { id: 1, position: [1, 0.5, 0.5], color: '#00f5ff', name: 'Europe' },
    { id: 2, position: [-0.8, 0.3, 0.8], color: '#bf00ff', name: 'Amérique' },
    { id: 3, position: [0.3, -0.9, 0.3], color: '#ff0080', name: 'Afrique' },
    { id: 4, position: [0.7, 0.2, -0.7], color: '#00ff80', name: 'Asie' },
    { id: 5, position: [-0.5, -0.5, -0.8], color: '#ffaa00', name: 'Océanie' }
  ], [])

  useFrameR3F((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {points.map((point) => (
        <group key={point.id} position={point.position}>
          <mesh
            onClick={() => onPointClick && onPointClick(point)}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'default'}
          >
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial 
              color={point.color} 
              emissive={point.color}
              emissiveIntensity={0.5}
            />
          </mesh>
          
          {/* Pulse ring autour du point */}
          <mesh>
            <ringGeometry args={[0.08, 0.12, 16]} />
            <meshBasicMaterial 
              color={point.color} 
              transparent 
              opacity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
      <ConnectionLines points={points.map(p => new THREE.Vector3(...p.position))} />
    </group>
  )
}

// Composant principal du globe
const GlobeCore = ({ onPointClick, showWireframe = true }) => {
  const globeRef = useRef()
  const atmosphereRef = useRef()
  
  useFrameR3F((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const globeMaterial = useMemo(() => (
    <meshPhongMaterial
      color="#001122"
      emissive="#001122"
      emissiveIntensity={0.1}
      shininess={100}
      transparent
      opacity={0.8}
      wireframe={showWireframe}
    />
  ), [showWireframe])

  const atmosphereMaterial = useMemo(() => (
    <meshBasicMaterial
      color="#00f5ff"
      transparent
      opacity={0.1}
      side={THREE.BackSide}
    />
  ), [])

  return (
    <>
      {/* Globe principal */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1, 32, 32]} />
        {globeMaterial}
      </mesh>

      {/* Atmosphère */}
      <mesh ref={atmosphereRef} scale={1.1}>
        <sphereGeometry args={[1, 32, 32]} />
        {atmosphereMaterial}
      </mesh>

      {/* Points interactifs */}
      <GlobePoints onPointClick={onPointClick} />

      {/* Lumières */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#00f5ff" />
    </>
  )
}

// Composant Globe3D principal exporté
const Globe3D = ({ 
  width = 400, 
  height = 400, 
  enableOrbitControls = true,
  showWireframe = true,
  onPointClick,
  className = ""
}) => {
  const [selectedPoint, setSelectedPoint] = useState(null)

  const handlePointClick = (point) => {
    setSelectedPoint(point)
    if (onPointClick) {
      onPointClick(point)
    }
  }

  return (
    <div 
      className={`globe-3d-container ${className}`}
      style={{ width, height }}
    >
      <Canvas
        camera={{ 
          position: [0, 0, 3], 
          fov: 75,
          near: 0.1,
          far: 1000
        }}
        style={{ background: 'transparent' }}
      >
        <GlobeCore 
          onPointClick={handlePointClick}
          showWireframe={showWireframe}
        />
        
        {enableOrbitControls && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={true}
            autoRotate={false}
            maxPolarAngle={Math.PI}
            minPolarAngle={0}
          />
        )}
        
        {/* Tooltip pour le point sélectionné */}
        {selectedPoint && (
          <Html position={[0, 1.5, 0]}>
            <div className="bg-black/80 text-white p-2 rounded-lg border border-neon-blue backdrop-blur-sm">
              <p className="text-sm font-cyber text-neon-blue">
                {selectedPoint.name}
              </p>
            </div>
          </Html>
        )}
      </Canvas>

      <style jsx>{`
        .globe-3d-container {
          position: relative;
          cursor: grab;
        }
        
        .globe-3d-container:active {
          cursor: grabbing;
        }
        
        canvas {
          border-radius: 50%;
          box-shadow: 
            0 0 50px rgba(0, 245, 255, 0.3),
            inset 0 0 50px rgba(0, 245, 255, 0.1);
        }
      `}</style>
    </div>
  )
}

export default Globe3D