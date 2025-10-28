// import e from 'express'
// import React, { useState } from 'react'

// function LiftingState() {
//   return (
//     <div>
//         <h1>Lifting state</h1>
//       <ChildState/>
//     </div>
//   )
// }

// export default LiftingState

// function ChildState(e){
//     // const[input,setInput]=useState(false)
//     return(
//         <>
//         <input
//         value={input}
//         placeholder='wriste something'
//         onChange={()=>setInput(e.target.value)}
//         >
        
//         </input>
        
//         </>
//     )
// }

//❤️❤️ paren compo to input compo then display compo

import React, { useState } from 'react'
function LiftingState() {
    const[input,setInput]=useState(false)
  return (
    <div>
      {/* <input
      placeholder='wrtie'
      name={input}
      onChange={(e)=>setInput(e.target.value)}
      /> */}
<Middle setInput={setInput} />
<Lift  input={input} setInput={setInput}/>


 </div>
  )
}

export default LiftingState



function Middle(props){
    return(

        <div>
  <input
      placeholder='wrtie'
      name={props.input}
      onChange={(e)=>props.setInput(e.target.value)}
      />


        </div>
    )
}


function Lift(props){
    return(

    <div>
<p> Same here:{props.input}</p>


    </div>   


    )
}

