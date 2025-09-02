import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Title = () => {

  const textRef1 = useRef(null);
  const textRef2 = useRef(null);

  useEffect(() => {
    gsap.from (textRef1.current, 
    {
      y: 100,
      opacity: 0,
      duration: 3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: textRef1.current,
        start: "top 80%",
        toggleActions: "play reverse reverse reverse",
        scrub: true
      }
    },
  )}, []);

    useEffect(() => {
    gsap.from (textRef2.current, {
      y:100,
      opacity: 0,
      duration: 3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: textRef2.current,
        start: "top 80%",
        toggleActions: "play reverse reverse reverse",
        scrub: true
      }
    })
  }, []);
  

  return (
    <div className='h-[200vh] pt-[50vh]'>
      <h1 ref={textRef1} 
          className='relative left-[100px] text-white text-4xl font-bold'>
        Welcome to the 
      </h1>
      <h1 ref={textRef2} 
          className='relative -right-[100px] text-white text-6xl font-extrabold'>
        SPACE
      </h1>
    </div>
  )
}

export default Title