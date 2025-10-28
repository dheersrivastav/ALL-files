import React, { useState } from "react";
const users = [
  {
    name: "Alice",
    age: 25,
  },
  { name: "Aman", age: 85 },
  { name: "Dheer", age: 45 },
  {
    name: "Ali",
    age: 35,
  },
];

function StateProblem() {
    const[user,setUser]=useState(
        [
            {
              name: "rani bai",
              age: 25,
            },
            { name: "Aman", age: 85 },
            { name: "Dheer", age: 45 },
            {
              name: "Ali",
              age: 35,
            },
          ]
    )
  return (
    <div>
        <ul>
      {user.map((values,i) => {
        return (
          <li key={i}>
            <p>{values.name}</p>
            <p>{values.age}</p>
            
          </li>
        );
      })}
      </ul>
    </div>
  );
}

export default StateProblem;
