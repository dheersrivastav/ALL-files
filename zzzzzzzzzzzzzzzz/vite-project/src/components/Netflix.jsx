import React from 'react'
import Data from '../api/data.json'
import Netflix1 from './Netflix1'


function Netflix() {


    const handleClick={

    }
  return (
    <>


    {/* {/* <p>data here:</p> */}
    <ul className='grid grid-cols-2 gap-3'>
     {Data.map((values)=>{
        return( 

            <Netflix1 key={values.id} data={values}/>
        //     <li key={values.id}>
        //     <img src={values.img_url} alt='img'   />
        //    { console.log(Data)}
        //     <p>{values.name}</p>
        //     <p>{values.rating}</p>
        //     <p>{values.description}</p>
        //     <p>{values.name}</p>
           
        //     <a href={values.watch_url} target='_blank'>
        //     <button >Watch</button>

        //     </a>
        
        //     </li>
        )
     })
     }
    </ul>
     {/* */} 
    
    </>
  )
}

export default Netflix
