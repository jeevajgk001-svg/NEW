import { useEffect,useLayoutEffect,useState } from "react";

export default function Effect(){
      let [number,setNumber]=useState(0)
    // useEffect(()=>{
    //     document.title="pagerendered:"+number
    // },[number])
    useLayoutEffect(()=>{
        document.title="page copount:"+number;
        fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
    },[number])
    return(
        <>
         <h3>
        {number}
    </h3>
    <button onClick={()=>{
        setNumber(number+1)
    }}>
        click to add 
    </button>   

     <button onClick={()=>{
                setNumber(number-1)
            }}>
                Click to Reduce value
            </button>
            <button onClick={()=>{
                setNumber(0)
            }}>
                Zero
            </button> 
    </>
    )
}