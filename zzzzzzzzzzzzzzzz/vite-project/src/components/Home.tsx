import React, { useContext } from 'react'
import { BioContext, useBioContext } from './ContextApi'

function Home() {
    // const {myName,myAge}=  useContext(BioContext)
        const {myName,myAge}= useBioContext();
  return (
    <>

    <div>welcome to Home page :{myName}</div>
    <div>welcome to my  :{myAge}</div>
    </>

  )
}

export default Home