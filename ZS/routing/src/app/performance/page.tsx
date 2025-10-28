//page to layout to browser




import React from 'react'
import Home from '../page'


function page() {
  return (
    <>
    {/* <Home/> */}
   <p>Welcome to Perfomrance</p>
      <div className='flex gap-10'> 
      <div className=' border animate-bounce bg-black h-30 w-30 rounded-full mt-15'></div>
      <div className=' border animate-bounce bg-white h-30 w-30 rounded-full mt-15'></div>
      <div className=' border animate-bounce bg-black h-30 w-30 rounded-full mt-15'></div>
      <div className=' border animate-bounce bg-white h-30 w-30 rounded-full mt-15'></div>
      </div>

      </>

   
   
    


    
  )
}
 

export default page
