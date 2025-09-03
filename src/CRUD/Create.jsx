import axios from "axios"
import { useState } from "react"
import View from "./view"
export default function Create(){
    const [name,setName]=useState("")
    const [age,setAge]=useState("")
    const [number,setNumber]=useState("")
    const save=(e)=>{
        e.preventDefault()
        axios.post("https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm",{name,age,number}).then((s)=>{
            alert("data saved!!")
        }).catch((err)=>{
            alert("error")
        })
         .then(() => {
        alert("Data saved!!");
      })
      .catch(() => {
        alert("Error saving data");
      });
 
    }
    return(
        <>
            <h1>
                Data form
            </h1>
            <form onSubmit={save}>
                <input type="text" placeholder="Enter name here" required value={name} onChange={(e)=>setName(e.target.value )}/>

                <input type="age" placeholder="Enter age here" required value={age} onChange={(e)=>setAge(e.target.value )}/> 

                <input type="number" placeholder="Enter number here" required value={number} onChange={(e)=>setNumber(e.target.value )}/>

                <input type="submit" />
            </form>
            <View />
        </>
    )
}
