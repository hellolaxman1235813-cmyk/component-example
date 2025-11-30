import { useState } from "react"

export default function StateDemo(){
    //cont[stateName,setSatetname]=useState(inital value)
    const [count,setCount]=useState(0)
    
    return(<div>
        <h1> Count::{count}</h1>
        
        
          <button onClick={()=>setCount(count+1)}>Increment</button>          
          <button onClick={()=>setCount(count-1)}>Decrement</button>
           
    </div>)
}