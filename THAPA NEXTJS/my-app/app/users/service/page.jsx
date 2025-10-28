'use client';

import React from 'react'
import style from "./service.module.css"
import Image from 'next/image'
import { Roboto } from 'next/font/google'

export const metaData={
  title:'service page',
  Description:'ka haal ba',
  authors:[
    {name:"dheer"},
    {name:"kimu singh"}
  ]
}

function Service() {
  return (
    <>

  
    <div className="font-roboto">Service</div>
    <button onClick={()=>alert('hi')}></button>
    <div className='mt-20 bg-amber-200'>
    <Image src="/vercel.svg" alt='hello' width={100} height={100}/>
    </div>
    </>
  )
}
export default Service


