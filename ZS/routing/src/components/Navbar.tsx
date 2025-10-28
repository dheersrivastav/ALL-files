import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className=' absolute z-20 text-white w-full '>
<nav className="flex  p-3 items-center justify-between mx-auto">
 <Link href={'/'}>  <h1 className='text-xl font-bold '>Welcome to My Home Page</h1></Link> 

    <div className='flex  gap-10 items-center justify-between mx-auto'>
      
      <p>   <Link href={'/performance'}>Perfomrance </Link></p> 
      <p>   <Link href={'/reliability'} scroll={true} >  Reliability </Link></p>
    </div>
    </nav>
    </div>
  )
}

export default Navbar
