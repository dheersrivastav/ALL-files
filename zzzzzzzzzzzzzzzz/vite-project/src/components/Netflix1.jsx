import React from 'react'

function Netflix1(props) {
    const {data}= props
    // const rating= 
    function handleClick(user){
        console.log(`hey${user} kaise ho`)
    }
    
  return (
    <div>
      <p>data here:</p>
     { console.log(props)}
     
            <li >
            <img src={data.img_url} alt='img'   />
           {/* { console.log(Data)} */}
            {/* <p>{values.name}</p>
            <p>{values.rating}</p>
            <p>{values.description}</p>
            <p>{values.name}</p>
            */}
               <p>{data.name}</p>
               <p><span>{data.rating >=18 ?"bg-yellow-500":"bg-red-400"}</span>{data.rating}</p>
               
               <p>{props.data.description}</p>
            <a href={props.data.watch_url} target='_blank'>

            <button onClick={()=>handleClick('ram')}>Watch</button>
            <button onClick={()=>handleClick('values')}>nini</button>
            <button onClick={()=>alert('im clicked')}>fuck</button>
           <button onClick={()=>handleClick('values')}></button>
            </a>
        
            </li>
        

    </div>
  )
}

export default Netflix1


