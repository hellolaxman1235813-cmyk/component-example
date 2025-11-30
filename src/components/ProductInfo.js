import { useState } from "react";

export default function ProductInfo(){
    const[product,setProduct]=useState({  name:"mobile",  price:"999999999"   });
    return(<div>
        <h1>Product Information</h1>
        <h2>{product.name}</h2>
        <h2>{product.price}</h2>
        
        <button onClick={()=>setProduct({...product, price:"777777"})}>Change</button>
    </div>)
}