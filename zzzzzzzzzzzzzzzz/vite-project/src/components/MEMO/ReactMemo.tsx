// import React, { useState } from 'react';
// import Counter from './Counter';

// function ReactMemo() {
//   const [count, setCount] = useState(0);
//   const bioData={
//     name:"dheer",
//   }

//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       {/* <button onClick={() => setCount(count + 1)}>Increase</button> */}
//       <button onClick={() => setCount((prev)=>prev+ 1)}>Increase</button>
      
//       <Counter/>
//     </div>
//   );
// }

// export default ReactMemo;



//   issues when props are passing then memmo not be handle


import React, { useMemo, useState } from 'react';
import Counter from './Counter';

function ReactMemo() {
  const [count, setCount] = useState(0);

  const mybioData=useMemo(()=>{
    return{
    name:"dheer",
    age:20
    }
    },[])
    
  //  const mybioData=
  // {
  //   name:"dheer",
  //   age:20
  //   }
    
    



  return (
    <div>
      <h1>Count: {count}</h1>
      {/* <button onClick={() => setCount(count + 1)}>Increase</button> */}
      <button onClick={() => setCount((prev)=>prev+ 1)}>Increase</button>
      <Counter biodata={mybioData} />

    </div>
  );
}

export default ReactMemo;

//when we pass object then use memo will useful not memo
//
