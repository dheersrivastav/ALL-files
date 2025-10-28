import React, { useState ,useEffect} from 'react'

function Effect() {

    const[count,setCount]=useState(0)
    const[date,setDate]=useState(0)

    useEffect(()=>{
        console.log('count',count)
    },[count])

    
    useEffect(()=>{
        setInterval(()=>{
            const date=new Date();
            setDate(date.toLocaleTimeString())
        },1000)

    },[])

  return (

    <>
    <div>useEffect</div>
    <p>{count}</p>
    <h1>Date:{date}</h1>
<button onClick={()=>setCount(count+1)}>Increament</button>
    </>
  )
}

export default Effect