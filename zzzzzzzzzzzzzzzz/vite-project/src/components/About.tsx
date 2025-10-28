import React, { useContext } from 'react'
// import { BioContext } from './ContextApi'
import { useBioContext } from './ContextApi'

function About() {
    // const {myName,myAge}=  useContext(BioContext)
    const {myName,myAge}=  useBioContext();
  return (
    <>

    <div>welcome to About page :{myName}</div>
    <div>welcome to my  :{myAge}</div>
    </>

  )
}

export default About