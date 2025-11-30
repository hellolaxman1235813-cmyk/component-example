import { useEffect, useState } from "react"

export default function ComponentExample(){
    const[name,setName]=useState("")
    const[mobile,setMobile]=useState("")


    useEffect(()=>{
        console.log("use Effect example")
    },[])

     useEffect(()=>{
        console.log("use Effect example without")
    },[])

    useEffect(()=>{
        console.log("use Effect example with state example")
    },[mobile,name])


    return (<div>
        <h1>Component Lifecycle Example</h1>
        <input placeholder="Enter a name" onChange={(e)=>setName(e.target.value)}/>
            <input placeholder="Enter a mobile" onChange={(e)=>setMobile(e.target.value)}/>
        </div> )
}