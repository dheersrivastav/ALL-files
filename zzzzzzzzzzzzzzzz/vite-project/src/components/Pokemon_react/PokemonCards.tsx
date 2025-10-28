// import React from 'react'

// function PokemonCards({pokemon}) {
//   return (
//     <>

// <div className='  border border-2 '>
//  <img src={pokemon.sprites.other.dream_world.front_default}></img>
//     <p>{pokemon.name}</p>

//   {/* { console.log(pokemon)} */}
//   </div>
//     </>
//   )
// }

// export default PokemonCards

import React from "react";

function PokemonCards({ pokemon }) {
  return (



    <div className=" border w-full h-full rounded-lg shadow-md p-4  items-center ">
      
      <img
        src={pokemon.sprites?.other?.dream_world?.front_default}
        className="  object-cover"
      />

      <p className="capitalize font-semibold text-lg">{pokemon.name}</p>
      {console.log(pokemon)}

        <div>
        {pokemon.types.map((curType) => curType.type.name).join(" ,")}
        </div>

        <div className="flex justify-around font-bold">
            <span>{pokemon.height} -height</span>
            <span>{pokemon.weight} -weight</span>
            <span>{pokemon.stats[5].base_stat} -stats</span>
            <span>{pokemon.base_experience} </span>
        </div>

<div>
{pokemon.abilities.map((abilityinfo)=>abilityinfo.ability.name).slice(0,1).join(" ,")}
</div>
    </div>
  );
}

export default PokemonCards;
