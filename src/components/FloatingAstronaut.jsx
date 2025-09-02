import { React, useEffect } from 'react'
import Astronaut from '../assets/12571.svg'
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FloatingAstronaut = () => {

    useEffect (() => {
        gsap.to('#astronaut', {
            y: -20,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        })
    }, [])


  return ( 
    <img 
        src={Astronaut}
        alt='astronaut' 
        id='astronaut'
        style={{ width: '200px', height: '200px' }} 
    />
  )
}

export default FloatingAstronaut