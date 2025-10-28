import { useEffect, useState } from "react"

export const Async=()=>{
    const[data,setData]=useState(false)
    const[isLoading,setIsLoading]=useState(true)
      const[error,setError]=useState(null)

    const API="https://jsonplaceholder.typicode.com/posts"

    // fetch(API)
    // .then((res)=>
    //     res.json())
    // .then((data)=>setData(data))
 
    // .catch((err)=>{
    //     console.log(err)
    // })

    const pokemon =async()=>{

         try {
         const res= fetch(API)
           const data= await res.json()  
           setData(data)
           setIsLoading(false)
         } catch (error) {

             setIsLoading(false)
         }
           

    }

    useEffect(()=>{
pokemon()
    },[])


    if(isLoading){
        return(
            <h1>Loading....</h1>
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
    return(
     <>
     {data.map((val)=>{
        return(

            <li key={val.id}>

                {val.title}
                
            </li>
        )
     })}
     
     </>
    )
}
// }