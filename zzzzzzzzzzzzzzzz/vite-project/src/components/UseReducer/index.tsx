// import { useReducer, useState } from "react"

// export const Reducer=()=>{
//     const reducer=(state,action)=>{
//         console.log(state,action);
//         if(action.type==="INCREAMENT"){
//             return state+1;
//         }
//         if(action.type==="DECREAMENT"){
//             return state-1;
//         }
//         if(action.type==="RESET"){
//             return state=0;
//         }
//     }



//     // const [count,setCount]=useState(0)
//     const[count,dispatch]=useReducer(reducer,0)
//     return(
//         <>
//         <p>{count}</p>
//         <button onClick={()=>dispatch({type:"INCREAMENT"})}>Increament</button>
//         <button onClick={()=>dispatch({type:"DECREAMENT"})}>DECREAMENT</button>
//         <button onClick={()=>dispatch({type:"RESET"})}>RESET</button>
       
        
//         </>
//     )
// }



//in better way

import { useReducer, useState } from "react"

export const Reducer=()=>{

    const initialState={
        count:0
    }
    const reducer=(state,action)=>{
        console.log(state,action);
        if(action.type==="INCREAMENT"){
            return state+1;
        }
        if(action.type==="DECREAMENT"){
            return state-1;
        }
        if(action.type==="RESET"){
            return state=0;
        }
    }

    // switch(action.type){
    //     case "INCREAMENT":
    //     return state+1

    //     case "DECREAMENT":
    //         return state-1;

    //         case "RESET":
    //             return state=0;
    //             default 
    //             return state;
    // }


    // const [count,setCount]=useState(0)
    const[state,dispatch]=useReducer(reducer,initialState)
    return(
        <>
        <p>{count}</p>
        <button onClick={()=>dispatch({type:"INCREAMENT"})}>Increament</button>
        <button onClick={()=>dispatch({type:"DECREAMENT"})}>DECREAMENT</button>
        <button onClick={()=>dispatch({type:"RESET"})}>RESET</button>
       
        
        </>
    )
}