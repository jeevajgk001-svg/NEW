import { useCallback, useMemo, useReducer    } from "react"

export default function Reducer(){
    const [a,b]=useReducer(function(a,action){
        if(action.type==="+"){
            return {count:a.count+1}
        }
        
        if(action.type==="0"){
            return {count:0}
            }
        else if(action.type==="-"){
            return {count:a.count-1}
        }
    },{count:0})

    let memo=useMemo(()=>{
        return a.count*345678976785645
    },[a.count])
    let call=useCallback((b,c)=>{
        return a.count+b+c
    },[a.count])
    return(
        <>
            <h2>
                value {a.count}
                <br />
                Memo  value {memo}
                <br />
                Call back function {call(2,3)}
             </h2>

             <button onClick={()=>{
                b({type:"+"})
             }}>
                Click to add
             </button>

             <button onClick={()=>{
                b({type:"-"})
             }}>
                click to less
             </button>

            <button onClick={() => {
                b({type:"0"})
            }}>
                 Click
            </button>

        </>
    )
}