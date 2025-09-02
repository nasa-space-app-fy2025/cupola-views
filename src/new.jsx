import React, { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF, Points, PointMaterial } from '@react-three/drei'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as random from 'maath/random'
import gsap from 'gsap'

// scroll plugin register
gsap.registerPlugin(ScrollTrigger)

// earth model and its spinning
function EarthModel ({ src = '/models/earth.glb', rotationSpeed = 0.12, scale = 1 }) {
  const gltf = useGLTF(src) // boiler to load the src 
  const ref = useRef() // boiler for having reference
  
  // boiler for using the reffered model
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += rotationSpeed * delta // (rotationSpeed) -> our own method, built-in methods -> (rotation.x, rotation.y, rotation.z)
    }
  })

  return <primitive ref={ref} object={gltf.scene} scale={scale} /> // primitive is an object to load our 3d model
}

// twinkling stars background
function TwinklingStars({ rotationSpeed = 0.02 }) {

  const positions = React.useMemo(() => {
    const COUNT = 5000
    const arr = new Float32Array(COUNT * 3)

    // creates a virtual container of radius 100 and generates stars at random places
    random.inSphere(arr, { radius: 100, randomness: 1 })

    // function to avoid stars closer to earth [will see later, for now its there]
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      const x = arr[i3], y = arr[i3 + 1], z = arr[i3 + 2]
      const dist = Math.hypot(x, y, z)

      if (dist < 20) {
        if (dist < 1e-6) {
          // re-roll a direction on the radius shell to avoid Infinity*0 => NaN
          const theta = Math.random() * 2 * Math.PI
          const u = Math.random() * 2 - 1 // cos(phi) in [-1,1]
          const r = 20
          const s = Math.sqrt(1 - u * u)
          arr[i3] = r * s * Math.cos(theta)
          arr[i3 + 1] = r * u
          arr[i3 + 2] = r * s * Math.sin(theta)
        } else {
          const f = 20 / dist
          arr[i3] = x * f
          arr[i3 + 1] = y * f
          arr[i3 + 2] = z * f
        }
      }
    }
    return arr
  }, [])

  const group = useRef()
  const material = useRef()
  // for rotating of stars and twinkling effect of the stars
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += rotationSpeed * delta // for the rotation of stars
    if (material.current) {
      material.current.opacity = 0.8 + Math.sin(state.clock.elapsedTime * 2) * 0.2 // for the twinkling of stars
    }
  })

  // returning all the stars made in form of gourp (i.e. objects)
  return (
    <group ref={group} rotation={[0, 0, Math.PI / 4]}>
      <Points positions={positions} stride={3} frustumCulled> // Points is wrapper for rendering a large no of points  
        <PointMaterial   // defines how a point looks
          ref={material}
          transparent
          color="white"
          size={0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  )
}


// space capsule and astronaut
function CapsuleAstronaut({ capsuleSrc = '/models/capsule.glb', astronautSrc = '/models/astronaut.glb' }) {
  const capsule = useGLTF(capsuleSrc)
  const astronaut = useGLTF(astronautSrc)

  const capsuleRef = useRef()
  const astronautRef = useRef()

  useEffect(() => {
    // fade in capsule materials
    capsule.scene.traverse((child) => {
      if (child.isMesh) {
        child.material.transparent = true
        child.material.opacity = 0
        gsap.to(child.material, {
          opacity: 1,
          duration: 2.5,
          scrollTrigger: {
            trigger: "#capsule-trigger",
            start: "top center",
            end: "top 20%",
            scrub: true
          }
        })
      }
    })
  }, [capsule])

  useEffect(() => {
    if (astronautRef.current) {
      gsap.fromTo(
        astronautRef.current.position,
        { y: -5, x: -3 },
        {
          y: 1.2,
          x: 0.5,
          scrollTrigger: {
            trigger: "#astronaut-trigger",
            start: "top center",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, [])

  return (
    <group>
      {/* capsule top left */}
      <primitive
        ref={capsuleRef}
        object={capsule.scene}
        scale={0.02}
        position={[-1, 1.5, 0]}
      />
      {/* astronaut near capsule door */}
      <primitive
        ref={astronautRef}
        object={astronaut.scene}
        scale={0.2}
        position={[0.5, 1.2, 0]}
      />
    </group>
  )
}

// title
function Title() {
  const line1 = useRef(null)
  const line2 = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: 200, y: -100 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      )
    }
  }, [])


  useEffect(() => {
    gsap.fromTo(
      line1.current,
      { x: 300, y: -200, opacity: 0 },
      {
        x: 0, y: 0, opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: line1.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true
        }
      }
    )

    gsap.fromTo(
      line2.current,
      { x: -300, y: 200, opacity: 0 },
      {
        x: 0, y: 0, opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: line2.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true
        }
      }
    )
  }, [])

  return (
    <div ref={titleRef} className='fixed inset-0 z-20 flex flex-col items-center justify-center text-white text-5xl font-bold pointer-events-none'>
      <div ref={line1}>The Window to the</div>
      <div ref={line2} className='mt-4'>WORLD</div>
    </div>
  )
}

// main app function
export default function App() {
  return (
    <>
      {/* Title Overlay */}
      <Title />

      {/* Fullscreen canvas as background */}
      <Canvas
        id="background-canvas"  
        style={{ position: 'fixed', inset: 0 }}
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
      >
        {/* lights */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <Suspense fallback={null}>
          {/* Section 1 */}
          <EarthModel src='/models/earth.glb' rotationSpeed={0.12} scale={0.02} />
          <TwinklingStars />

          {/* Section 2 */}
          <CapsuleAstronaut
            capsuleSrc='/models/capsule.glb'
            astronautSrc='/models/astronaut.glb'
          />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Dummy content for scrolling */}
      <div style={{ height: '500vh' }}>
        {/* <div id='title-trigger' style={{ height: '100vh' }}>
          <p>I am Rama Siva Sai Srinivas</p>
        </div> */}

        <div id="astronaut-trigger" style={{ height: "150vh" }}>
          <p>Scroll to bring astronaut</p>
        </div>

        {/* Capsule + astronaut */}
        <div id='capsule-trigger' style={{ height: '150vh', background: 'transparent' }}>
          <p>Scroll to release astronaut</p>
        </div>
      </div>
    </>
  )
}


