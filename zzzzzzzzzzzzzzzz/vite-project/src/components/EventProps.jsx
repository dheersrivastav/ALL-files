// import React from 'react'

// function EventProps() {
//     const handleClick(){
//         alert('nice guy')
//     }
//   return (
//    <>
   
//    </>
//   )
// }

// export default EventProps


// function Child(props){
//     return(
//         <>
// <button onClick={handleClick}></button>
// <button onClick={propse.data}></button>
// <button></button>
// </>
//     )
// }

import React from 'react'

function EventPropagation() {

function Grand(){
    console.log('grand called')
}

function kalu() {
    console.log('kalu called')
}

function Child(){
    // e.stopPropagtion
    console.log('child called')
}

  return (
   <> 
   
    <div className="relative flex justify-center items-center h-screen">
      <div className="relative border-4 border-red-500 p-10 w-64 h-64 flex justify-center items-center"  onClick={Grand}>
        <div className="absolute border-4 border-blue-500 p-8 w-48 h-48 flex justify-center items-center"  onClick={kalu}>
          <div className="absolute border-4 border-green-500 p-5 w-32 h-32 flex justify-center items-center"  onClick={Child}>
            <button className="border px-4 py-2 bg-green-200" onClick={Child}>
              Child
            </button>
          </div>
        </div>
      </div>

       {/* <div className="relative border-4 border-red-500 p-10 w-64 h-64 flex justify-center items-center"  onClickCapture={Grand}>
        <div className="absolute border-4 border-blue-500 p-8 w-48 h-48 flex justify-center items-center" onClickCapture={kalu}>
          <div className="absolute border-4 border-green-500 p-5 w-32 h-32 flex justify-center items-center"  onClickCapture={Child}>
            <button className="border px-4 py-2 bg-green-200" onClick={Child}>
              Child
            </button>
          </div>
        </div>
      </div> */}
      </div>
   
   </>
  )
}

export default EventPropagation

