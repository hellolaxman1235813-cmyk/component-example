import { useState } from "react"
export default function Product()
{
    const[Product,setProduct]=useState([{ name:"laptop",price:"xxxx"}, { name:"laptop2",price:"yyyyy"} ]);
    
    return(<div>
        <h1>Product List</h1>
        { 
            Product.map(
                                            ( value,index)=>   
                                                < div key={index}>  

                                                        <h2>{value.name}</h2 >     
                                                        <h2>{value.price}</h2>     
                                            
                                                </div>
                        )
         };
     </div>)
}