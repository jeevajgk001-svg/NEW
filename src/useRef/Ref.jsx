import { useEffect, useRef, useState } from "react"

export default function Ref(){
    let [num,setNum]=useState(0)

    let demoRef=useRef(0);

    useEffect(()=>{
        demoRef.current+=num
    },[num])
    return(
        <>
            <h3>
                {demoRef.current}
            </h3>
            <button onClick={()=>setNum(num+1)}>
                Click
            </button>
        </>
    )
}