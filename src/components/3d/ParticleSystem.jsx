// components/3D/ParticleSystem.jsx
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Composant particules flottantes
const FloatingParticles = ({ count = 100, colors = ['#00f5ff', '#bf00ff', '#ff0080'] }) => {
  const meshRef = useRef()
  const particlesRef = useRef()

  // Générer positions et propriétés des particules
  const particleData = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors32 = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const velocities = new Float32Array(count * 3)

    const colorObjects = colors.map(color => new THREE.Color(color))

    for (let i = 0; i < count; i++) {
      // Positions aléatoires dans un cube
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      // Couleurs aléatoires
      const colorIndex = Math.floor(Math.random() * colorObjects.length)
      const color = colorObjects[colorIndex]
      colors32[i * 3] = color.r
      colors32[i * 3 + 1] = color.g
      colors32[i * 3 + 2] = color.b

      // Tailles variables
      sizes[i] = Math.random() * 0.5 + 0.1

      // Vélocités pour le mouvement
      velocities[i * 3] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }

    return { positions, colors: colors32, sizes, velocities }
  }, [count, colors])

  // Animation des particules
  useFrame((state) => {
    if (particlesRef.current && meshRef.current) {
      const positions = particlesRef.current.attributes.position.array
      const velocities = particleData.velocities

      for (let i = 0; i < count; i++) {
        // Mouvement avec vélocité
        positions[i * 3] += velocities[i * 3]
        positions[i * 3 + 1] += velocities[i * 3 + 1]
        positions[i * 3 + 2] += velocities[i * 3 + 2]

        // Rebond aux limites
        if (Math.abs(positions[i * 3]) > 10) velocities[i * 3] *= -1
        if (Math.abs(positions[i * 3 + 1]) > 10) velocities[i * 3 + 1] *= -1
        if (Math.abs(positions[i * 3 + 2]) > 10) velocities[i * 3 + 2] *= -1
      }

      particlesRef.current.attributes.position.needsUpdate = true
      
      // Rotation globale
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry ref={particlesRef}>
        <bufferAttribute
          attach="attributes-position"
          array={particleData.positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={particleData.colors}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={particleData.sizes}
          count={count}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={0.8}
        size={0.1}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Particules connectées (réseau neuronal)
const NetworkParticles = ({ nodeCount = 30 }) => {
  const nodesRef = useRef()
  const linesRef = useRef()

  const networkData = useMemo(() => {
    const nodes = []
    const connections = []

    // Créer les nœuds
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.01
        )
      })
    }

    // Créer les connexions
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].position.distanceTo(nodes[j].position)
        if (distance < 5 && Math.random() > 0.7) {
          connections.push({ from: i, to: j, strength: Math.random() })
        }
      }
    }

    return { nodes, connections }
  }, [nodeCount])

  useFrame((state) => {
    if (nodesRef.current && linesRef.current) {
      const nodePositions = nodesRef.current.geometry.attributes.position.array
      const linePositions = linesRef.current.geometry.attributes.position.array

      // Animer les nœuds
      networkData.nodes.forEach((node, i) => {
        node.position.add(node.velocity)
        
        // Rebonds
        if (Math.abs(node.position.x) > 7) node.velocity.x *= -1
        if (Math.abs(node.position.y) > 7) node.velocity.y *= -1
        if (Math.abs(node.position.z) > 7) node.velocity.z *= -1
        
        nodePositions[i * 3] = node.position.x
        nodePositions[i * 3 + 1] = node.position.y
        nodePositions[i * 3 + 2] = node.position.z
      })

      // Mettre à jour les lignes de connexion
      networkData.connections.forEach((connection, i) => {
        const fromNode = networkData.nodes[connection.from]
        const toNode = networkData.nodes[connection.to]

        linePositions[i * 6] = fromNode.position.x
        linePositions[i * 6 + 1] = fromNode.position.y
        linePositions[i * 6 + 2] = fromNode.position.z
        linePositions[i * 6 + 3] = toNode.position.x
        linePositions[i * 6 + 4] = toNode.position.y
        linePositions[i * 6 + 5] = toNode.position.z
      })

      nodesRef.current.geometry.attributes.position.needsUpdate = true
      linesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  const nodePositions = useMemo(() => {
    const positions = new Float32Array(nodeCount * 3)
    networkData.nodes.forEach((node, i) => {
      positions[i * 3] = node.position.x
      positions[i * 3 + 1] = node.position.y
      positions[i * 3 + 2] = node.position.z
    })
    return positions
  }, [networkData.nodes, nodeCount])

  const linePositions = useMemo(() => {
    const positions = new Float32Array(networkData.connections.length * 6)
    networkData.connections.forEach((connection, i) => {
      const fromNode = networkData.nodes[connection.from]
      const toNode = networkData.nodes[connection.to]
      
      positions[i * 6] = fromNode.position.x
      positions[i * 6 + 1] = fromNode.position.y
      positions[i * 6 + 2] = fromNode.position.z
      positions[i * 6 + 3] = toNode.position.x
      positions[i * 6 + 4] = toNode.position.y
      positions[i * 6 + 5] = toNode.position.z
    })
    return positions
  }, [networkData])

  return (
    <group>
      {/* Nœuds du réseau */}
      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={nodePositions}
            count={nodeCount}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f5ff"
          size={0.2}
          transparent
          opacity={0.8}
        />
      </points>

      {/* Connexions du réseau */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={linePositions}
            count={networkData.connections.length * 2}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f5ff"
          transparent
          opacity={0.3}
        />
      </lineSegments>
    </group>
  )
}

// Composant principal ParticleSystem
const ParticleSystem = ({ 
  type = 'floating', // 'floating', 'network', 'both'
  width = 400, 
  height = 400,
  particleCount = 100,
  colors = ['#00f5ff', '#bf00ff', '#ff0080'],
  className = ""
}) => {
  return (
    <div 
      className={`particle-system ${className}`}
      style={{ width, height }}
    >
      <Canvas
        camera={{ 
          position: [0, 0, 10], 
          fov: 75 
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        
        {(type === 'floating' || type === 'both') && (
          <FloatingParticles 
            count={particleCount} 
            colors={colors}
          />
        )}
        
        {(type === 'network' || type === 'both') && (
          <NetworkParticles nodeCount={Math.floor(particleCount / 3)} />
        )}
      </Canvas>

      <style jsx>{`
        .particle-system {
          position: relative;
          pointer-events: none;
        }
        
        canvas {
          width: 100% !important;
          height: 100% !important;
        }
      `}</style>
    </div>
  )
}

export default ParticleSystem