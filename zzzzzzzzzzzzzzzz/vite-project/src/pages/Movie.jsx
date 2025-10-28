// import React from 'react'
// import { useLoaderData } from 'react-router-dom'

// function Movie() {
//   const moviesData= useLoaderData()
//     console.log(moviesData)
//   return (
//     <>
//     <h1>movies</h1>
//     <ul>
//       {moviesData.Search.map((value,index)=>{
//         <li key={value.imdbID }>
//           {value.Title}
//         </li>
//       })}
//     </ul>
    
//     </>
//   )
// }

// export default Movie

import React from 'react'
import { useLoaderData } from 'react-router-dom'
import Card from '../components/UI/Card'
 //useLOader is hook which used for load data loader define in app.js routij
 //to get their values
function Movie() {
  const moviesData = useLoaderData()
  console.log(moviesData)

  return (
    <>
      <h1>Movies</h1>
      {/* <ul>
        {moviesData.Search.map((value) => (
          <li key={value.imdbID}>
            {value.Title}
          </li>
        ))}
      </ul> */}

      <ul>
        {moviesData.Search.map((value)=>{
          return(
            <Card key={value.imdbID} value={value} />
          )
        })}
      </ul>
    </>

  )
}

export default Movie

function name(){
  return (
    <h1>joker singh</h1>
  )
}
