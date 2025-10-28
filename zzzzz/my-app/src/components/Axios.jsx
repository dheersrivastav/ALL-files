import React, { useEffect } from 'react'
import { getPost } from './Service/config'

function Axios() {
const res=async()=>{
    await getPost()
    console.log(res)
}

useEffect(()=>{
    getPost()
},[])

  return (
    <div>
      <h1>Flower name singh</h1>
    </div>
  )
}

export default Axios
