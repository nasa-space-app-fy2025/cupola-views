import React, { useEffect } from 'react'
import SpaceWithEarthAndStars from './components/SpaceWithEarthAndStars'
import Title from './components/Title.jsx'
import FloatingAstronaut from './components/FloatingAstronaut.jsx'
import GalaxyScene from './components/Galaxy.jsx'
import Stars from './components/TwinklingStars.jsx'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

// main app function
function App() {

  useEffect(() => {
    gsap.to(".earth-canvas", {
      opacity: 0,
      scrollTrigger: {
        trigger: '.galaxy-section',
        start: 'top center',
        scrub: true,
      },
    })

    gsap.to(".galaxy-canvas", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".galaxy-section",
        start: "top center",
        scrub: true,
      },
    })

    gsap.fromTo(".title-section", 
      { opacity: 0,
        y: 100
      }, 
      {
      opacity: 1,
      y: 0,
      scrollTrigger: {
        trigger: ".title-section",
        start: "top center",
        scrub: true,  
      },
    })
  }, [])



  return (
    <>
      <div className='earth-canvas min-h-screen relative'>
        <SpaceWithEarthAndStars />
      </div>

      <div className='galaxy-canvas min-h-screen relative galaxy-section'>
        <GalaxyScene />
      </div>

      <div className='title-section'>
        <Title />
      </div>

      {/* paragraph content */}
      <section id='paragraph-section'
              className='min-h-screen bg-white flex flex-col items-center justify-center p-10'>
        <h1 className='text-2xl font-bold text-black mb-4'>My Paragraph Content</h1>
        <p className='text-gray-700 max-w-2xl text-center'>
          This is the content that appears as you scroll down after the canvas.
        </p>
      </section>


    </>
  )
}

export default App


