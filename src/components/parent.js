import { useState } from "react";
import ChildDisplay from "./ChildDisplay";
import Childbuttons from "./childbuttons";
function Parent(){
    const[count,setCount]=useState(0)
    return(<div>
        <h1>Parent Component</h1>
        <ChildDisplay count={count}/>
        <Childbuttons increase={()=>setCount(count+1)}
        decrease={()=>setCount(count-1)}/>
    </div>)

}
export default Parent;