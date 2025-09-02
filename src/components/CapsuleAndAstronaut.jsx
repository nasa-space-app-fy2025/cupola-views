import React, { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all"

// scroll plugin register (required)
gsap.registerPlugin(ScrollTrigger)

const CapsuleAndAstronaut = () => {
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


    // Astronaut fade-in
    useEffect(() => {
      if (astronaut.scene) {
        astronaut.scene.traverse((child) => {
          if (child.isMesh) {
            child.material.transparent = true
            child.material.opacity = 0
            gsap.to(child.material, {
              opacity: 1,
              duration: 2,
              scrollTrigger: {
                trigger: "#astronaut-trigger",
                start: "top center",
                end: "top 20%",
                scrub: true,
              },
            })
          }
        })
      }
    }, [astronaut])


    // useEffect(() => {
    //   if (astronautRef.current) {
    //     gsap.fromTo(
    //       astronautRef.current.position,
    //       { y: -5, x: -3 },
    //       {
    //         y: 1.2,
    //         x: 0.5,
    //         scrollTrigger: {
    //           trigger: "#astronaut-trigger",
    //           start: "top center",
    //           end: "bottom top",
    //           scrub: true,
    //         },
    //       }
    //     );
    //   }
    // }, [])

    return (
      <group>
        {/* capsule top left */}
        <primitive
          ref={capsuleRef}
          object={capsule.scene}
          scale={1}
          position={[-105, 0, 0]}
        />
        {/* astronaut near capsule door */}
        <primitive
          ref={astronautRef}
          object={astronaut.scene}
          scale={1}
          position={[-100, 0, 0]}
        />
      </group>
    )
  }

  return <CapsuleAstronaut />
}

export default CapsuleAndAstronaut


// return (
//   <>
//     <div className="canvas-continer">
//     <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
//       <ambientLight intensity={0.5} />
//       <directionalLight position={[5, 5, 5]} intensity={1} />
//       <Suspense fallback={null}>
//         <CapsuleAstronaut />
//       </Suspense>
//       <OrbitControls />
//     </Canvas>
//     </div>


//   </>
// )


// position={[-1, 1.5, 0]}
// position={[0.5, 1.2, 0]}


