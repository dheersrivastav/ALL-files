import seriesData from '../api/seriesData.json'
import  List  from './List'

 const NetflixSeries =()=>{

    const apple='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae, vel.'
    const name='Clother of Roadster'
    const price='>Rs. 8000/'
    const age=20
    
    let can= "not available"
    if(age >=10) can= "watch out"
    
    const homeGenre=()=>{
    const genre='lover of coders freinds'
    return genre
    }
      return(
        <>
      <div >
        <ul className='grid grid-cols-2 justify-center items-center' >
            {seriesData.map((value)=>{
                return(
                <List  key={value.id} data={value}/>
                 
        // return(   <li key={value.id} >
          
        //     <img src={value.img_url} alt='value.id' height="40%" width="40%"/>
        //     <p >{value.rating}</p>
        //     <p>{value.description}</p>
        //     <p>{value.genre}</p>
        //     <p>{value.cast}</p>
        //     <a href={value.watch_url} target='_blank'>
        //     <button>Watch Now</button>
        //     </a>
        //     {/* <p>{homeGenre()}</p>
        //     <button>{age <= 18 ? "Not Eligible":"Watch Now"}</button>
        //     <button>{can}</button>
        //    */}
        //     </li>
        // )
                )
        })}
       
        </ul >
    </div> 
    </>
      )
    }
     export default NetflixSeries

//   export  const Header=()=>{
//         return <h1>Header Parts</h1>
//       }
      
//   export  const Footer=()=>{
//         return <h1>Footer Parts Copyright</h1>
//       }

      
    
   
    
    
    
    