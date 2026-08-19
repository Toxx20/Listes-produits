import { useState } from "react"
import { Checkbox } from "./components/input/Checkbox"
import { Input } from "./components/input/Input"
import {ProductCategory} from "./components/product/ProductCategory"
import {ProductName} from "./components/product/ProductName"
import { Range } from "./components/input/Range"

const PRODUCTS = [  
    {category: "Fruits", price: "$1", stocked: true, name: "Apple"},  
    {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},  
    {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},  
    {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},  
    {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},  
    {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}  
]

function App() {
  const [showProduct,setshowProduct]= useState(false)
  const [searchProduct,setsearchProduct]= useState('')
  const [filterProduct,setfilterProduct] = useState(3)

  function handleChange(){
    return setshowProduct(!showProduct)
  }

  function slicePrice(e){
    const arr =e.split("")
    return arr.slice(1)
  }



  let result 
  if(showProduct===true){
    result = PRODUCTS.filter((el)=>{
      return (el.stocked===true)
    })
  }else{
    result = PRODUCTS
  }

  result = result.filter((el) =>
    el.name.toLowerCase().includes(searchProduct.toLowerCase())
  )

    result = result.filter((e) =>{ 
      const price = slicePrice(e.price)
      return price <=filterProduct}
  )





  return <div className="flex flex-col justify-center items-center gap-4" >
      <SearchBar
        showProduct={showProduct}
        onsetProduct={handleChange}
        searchProduct={searchProduct}
        handleSearch={setsearchProduct}>
      </SearchBar>
      <ProductTable product={result}></ProductTable>
      <RangeFilter 
        value={filterProduct}
        min={0}
        max={5}
        step={1}
        handleChange={setfilterProduct}></RangeFilter>
    </div>
  
}

function SearchBar({showProduct,onsetProduct,searchProduct,handleSearch}){
  return <div className="flex flex-col gap-y-0.5">

      <Input 
        value={searchProduct}
        onChange={handleSearch}>          
        </Input>
      <Checkbox 
        checked={showProduct}
        onChange={onsetProduct}></Checkbox>
  </div>
}

/**
 * 
 * @param {Array} product 
 * @returns {Array}
 */
function ProductTable({product}){
  const arr = []
  let currentValue = ''
  let i = 1
  for(let el of product){
    if(currentValue !== el.category){
      arr.push( 
          <ProductCategory key={el.name} product={el.category}></ProductCategory>
      )
      currentValue = el.category
    }
    arr.push(<ProductName key={i+=1} product={el}></ProductName> )
  }

  return <table className="text-center border-collapse table-fixed w-full">
    <thead>
      <tr className="border-y">
      <th className="py-2">Name</th>
      <th>Price</th>
      </tr>
    </thead>
    <tbody>
      {arr}
    </tbody>
  </table>
}

function RangeFilter({value,min,max,step,handleChange}){
  return <Range 
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={handleChange}></Range>
}



export default App
