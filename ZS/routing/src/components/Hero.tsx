import React from 'react'
import Image from 'next/image'
import Gym from "../../public/gym.jpeg"
// import {Gym} from "@/public/gym.jpeg"

function Hero() {
  return (
    <div className=' relative h-screen'>
        <div className=' absolute inset-0 -z-10'>

     <Image
      src={Gym}
      alt='gym pic'
      fill
    //   style={{objectFit:"cover"}}
      >

      </Image>

      <div className=' absolute inset-0 bg-gradient-to-r from-slate-900'></div>
      </div>
      <div className='flex items-center justify-center pt-64'>
        <h1 className='text-white font-bold text-4xl shadow-2xl'>Proffesional Gym</h1>
      </div>
    </div>
  )
}

export default Hero
