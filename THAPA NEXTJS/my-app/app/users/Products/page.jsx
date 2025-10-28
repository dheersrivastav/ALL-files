import ProductList from "./ProductList";


const Products =async(props)=>{
  const searchParam=  await props.searchParams;
//   console.log(seacrhParams)

const category = searchParam?.category || "all";
const sort = searchParam?.sort || "all";
const page = searchParam?.page || "all";

  return (
    <div>
  <h1>Search params</h1>
  showing {category} products, sorted {sort},page{page}
  </div>

  )
}

export default Products