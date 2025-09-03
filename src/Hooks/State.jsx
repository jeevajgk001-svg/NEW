import { useState } from "react"

export default function State(){
    let [name,setname]=useState('Dinesh')
    const [number,setnumber]=useState(0)
    return(
        <>
            <h3>
                {name}
                <br />
                {number}
            </h3>

            <button onClick={()=>{
                setname('Jeeva')
                setnumber(number+1)
            }}>
                ClicktoChange
            </button>

            <button onClick={()=>{
                setnumber(number-1)
            }}>
                Click to Reduce value
            </button>
            <button onClick={()=>{
                setnumber(0)
            }}>
                Zero
            </button>
        </>
    )
}