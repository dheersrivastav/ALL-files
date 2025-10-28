import React from 'react'

function Card(props) {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition duration-300">
  <img
    className="w-full h-48 object-cover"
    src={props.value.Poster}
    alt="Card Image"
  />
  <div className="p-4">
    <h1>{props.value.Year
    }</h1>
    <h2 className="text-xl font-semibold text-gray-800">{props.value.Title}</h2>
  </div>
</div>
  )
}

export default Card