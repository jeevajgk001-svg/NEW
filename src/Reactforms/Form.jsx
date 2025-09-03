import { useState } from "react"

export default function Form(){
    function save(e){
        e.preventDefault()
        if(!name){
        alert('please enter name')
    }
    else{
        setvalue(name)
    }
    }

    function cancel(){
        alert('form reset')
    }

    const [name,setname]=useState("")
    const [value,setvalue]=useState("")
    
    return(
        <>
            <form onSubmit={save} onReset={cancel}>
                <input type="text" placeholder="enter name  here" value={name} onChange={(e)=>setname(e.target.value)}/>
                <br />
                {
                    !name?<p>please enter detail</p>:"/"
                }
                <input type="submit" />
                <input type="reset" />
            </form>
            <h3>
                user {value}
            </h3>
        </>
    )
}