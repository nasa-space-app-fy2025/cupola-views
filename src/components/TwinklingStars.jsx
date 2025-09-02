import React, { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Points, PointMaterial } from '@react-three/drei'
import * as random from 'maath/random'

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

const Stars = () => {

    return (
        <>
            {/* Fullscreen canvas as background */}
            <div>
                <Canvas
                    id="background-canvas"
                    style={{ position: 'fixed', inset: 0 }}
                    camera={{ position: [0, 0, 6], fov: 45 }}
                    dpr={Math.min(window.devicePixelRatio, 1.5)}>

                    {/* lights */}
                    <ambientLight intensity={0.3} />
                    <directionalLight position={[5, 5, 5]} intensity={1.2} />

                    <Suspense fallback={null}>
                        <TwinklingStars />
                    </Suspense>

                    <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
            </div>
        </>
    )
}

export default Stars