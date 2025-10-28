import React, { useEffect } from 'react'
import axios from 'axios'

function page() {
  const API='http://www.omdbapi.com/?apikey=[yourkey]&'

const MovieData=async()=>{
  try {
    const res= await axios.get(API)
    console.log(res.data)
  } catch (err) {
    console.log(err)
  }
}
}

useEffect(()=>{
MovieData()
},[])

  return (
    <div>
      {
        MovieData.map((v)=>{
          return(
          <li>
            <Card key={v.id}/>
           <p>{v.title}</p>
          </li>

          )
        })
      }
      
    </div>
  )
}

export default page
