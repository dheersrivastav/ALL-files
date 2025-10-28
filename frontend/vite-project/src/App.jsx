// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import './App.css';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const[input,setInput]=useState()

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const res = await axios.get('http://localhost:8080/api/products?input='+input); // ✅ Ensure full API URL
//         console.log(res.data);
//         setProducts(res.data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       } finally {
//         setLoading(false); // ✅ Always stop loading
//       }
//     };

//     fetchProducts();
//   }, []);

//   // if (loading) {
//   //   return <h1>Loading...</h1>;
//   // }


//   if{value}{
//     return <h1>loading......</h1>
//   }
//   return (
//     <>
    
//       <div>
//         <h1>Welcome to my page</h1>
//         <input  type='text' placeholder='Search' value={input}  onChange={(e)=> setInput(e.target.value)}></input>
//         {loading && <h1> loading.....</h1>}
//         <p>Number of products: {products.length}</p>
//         <ul>
//           {products.map((product) => (
//             <li key={product.id}>
//               <img src={product.image} alt={product.name} width="100" />
//               <p>{product.name} - ${product.price}</p>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </>
//   );
// }

// export default App;
