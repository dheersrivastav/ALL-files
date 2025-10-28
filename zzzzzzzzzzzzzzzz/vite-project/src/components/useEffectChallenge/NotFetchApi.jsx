// fetch("https://jsonplaceholder.typicode.com/posts")


import React, { useEffect, useState } from 'react'
export function NotFetchApi() {

    const API="https://pokeapi.co/api/v2/pokemon/squirtle"
    //  const APIS="https://pokeapi.co/api/v2/pokemon?limit=24"
    // const API="https://jsonplaceholder.typicode.com/posts"
    // const[data,setData]=useState([])
    const[data,setData]=useState(null)
    const[isLoading,setIsLoading]=useState(true)
    const[error,setError]=useState(null)


     
const fetchPost=()=>{
    fetch(API)
    .then((res)=> res.json())
    .then((data)=>{
        setData(data)
    setIsLoading(false)
})
    .catch((err)=>{
        console.log(err)
        setError(false)
    setIsLoading(false)
    
    }
    )
}



//ASYNC AWAIT
   const pokemon=async()=>{
           try {
       const res=  await fetch(API)
        const data=  await res.json();
        setData(data)
        setIsLoading(false)
           } catch (error) {
            
            setError(error)
            setIsLoading(false)
            
           }

           
   }


    useEffect(()=>{
    // fetch("https://jsonplaceholder.typicode.com/posts")
    // .then((res)=> res.json())
    // .then((data)=>setData(data))
    // .catch((err)=>console.log(err))
    // fetchPost()
    pokemon()

    },[])

    https://pokeapi.co/api/v2/pokemon/pikachu
 
    // fetch("https://jsonplaceholder.typicode.com/posts")
    // .then((res)=> res.json())
    // .then((data)=>setData(data))
    // .catch((err)=>console.log(err))


    if(isLoading){
        return(
            <div>
                <h1>Loading...</h1>
            </div>
        )
    }

    if(error){
        return(
            <div>
                <h1>{error.message}</h1>
            </div>
        )
    }

    
    
// if(data){
  return (
    <>
    <div>NotFetchApi</div>
    {console.log('coming data',data)}
    <img src={data.sprites.other.dream_world.front_default} alt={data.name}/>
    <img src={data.sprites.
back_shiny
} alt={data.name}/>
    {data.name}
    {data.weight}
    {/* {data.map((val)=>{
        return(
<li key={val.id}> */}
{/* <p>{val.title}</p> */}


{/* </li>
        )
    })} */}

</>

  )
// }
}

