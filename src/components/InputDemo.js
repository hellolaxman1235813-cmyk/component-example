import { useState } from "react";

export default function InputDemo(){
    const [name,stateName]=useState("")
    const [mobile,stateMobile]=useState("")
    return(<div>
        <input placeholde="Enter Name" onChange={(e)=>stateName(e.target.value)}/> 
        <h1>Name::{name}</h1>
        <input placeholde="Enter Mobile Number" onChange={(e)=>stateMobile(e.target.value)}/> 
        <h2>Mobile Number::{mobile}</h2>
    </div>)
}