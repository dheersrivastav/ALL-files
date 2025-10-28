// import { useEffect, useState } from "react";

// export const Pokemon=()=>{
//     const[data,setData]=useState(false)


//    const API="https://pokeapi.co/api/v2/pokemon?limit=24"

//    const pok= async()=>{
//     try {
//         const res= await fetch(API)
//         const data= await res.json();

//         const detailedPokemonData=data.results.map(async(values)=>{
//         const res= await fetch(values.url)
//         const data= await res.json();
//         console.log(data)
//     })

//     } catch (error) {
//         console.log(error)
        
//     }
// }

//    useEffect(()=>{
// pok()
//    },[])

//     return(
//         <div>

// {data.map((values)=>{
//     return (
//         <li key={values.id}>{values.name}</li>
//     )
// })}
// </div>
//     )
// }



import { useEffect, useState } from "react";
import PokemonCards from "./PokemonCards";

export const Pokemon = () => {
  const [data, setData] = useState([]);
  const[loading,setLoading]=useState(true)
  const[error,setError]=useState(null)
  const[search,setSearch]=useState("")

  const API = "https://pokeapi.co/api/v2/pokemon?limit=124";

  const pok = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemonData = await Promise.all(
        data.results.map(async (values) => {
          const res = await fetch(values.url);
          const pokemonData = await res.json();
          return pokemonData;
        })
      );

      setData(detailedPokemonData); // Set the fetched data
      setLoading(false);
     
    } catch (error) {
      console.log(error);
      setLoading(false)
      setError(false)
    }
  };

  useEffect(() => {
    pok();
  }, []);
  
if(loading){
    return (
        <div>
            <h1>Loading....</h1>
        </div>
    )
}

//search functionalities
const searchData= data.filter((curPokemon)=>curPokemon.name.toLowerCase().includes(search.toLowerCase()))

if(error){
    return (
        <div>
            <h1>{error.message}</h1>
        </div>
    )
}

  return (
<>
    <div>
    <input type="text" placeholder="search pokemon" value={search} onChange={(e)=>setSearch(e.target.value)}></input>
  </div>
   
      <ul>
        {/* {data.map((pokemon) => ( */}
        {searchData.map((pokemon) => (
        //   <li key={pokemon.id}>{pokemon.name}</li>
        <PokemonCards key={pokemon.id} pokemon={pokemon} ></PokemonCards>
        ))}
      </ul>
      </>
  );
};










