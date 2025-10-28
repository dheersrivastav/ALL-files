import React from 'react'

function ParentComponent() {
  return (
    <>
    <div>Propdrilling</div>

    <ChildComponent data="i love india"/>
    </>
  )
}

export default ParentComponent


const ChildComponent=(props)=>{
  return(
    <>
   
   <div>Propdrilling  B</div>
    <GrandComponent data={ props.data}/>
    
    </>
  )
}



const GrandComponent=(props)=>{
    return (
        <>
         <div>Propdrilling C</div>
        {props.data}
        </>
    )
}



