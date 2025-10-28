import React from 'react'

const getApiData= async ()=> {

    try {
        const response= await fetch(`http://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&s=titanic&page=1`)
          const data=response.json()
          return data;
          console.log(data)
            
        } catch (error) {
            
            console.log(error)
        }

  return (
    <>
   
    
    </>
  )
}

export default getApiData