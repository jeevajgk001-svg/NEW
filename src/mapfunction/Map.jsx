import { useState } from "react"

export default function Map(){
    let a=[
        "html","css","js","react","python","java","r"
    ]
    let  [name,setName]=useState("")
    let [data,setData]=useState([])

    const load=(e)=>{
        e.preventDefault()
        setData([...data,name])
    }
    return(
        <>
            <h1>
                Map function
            </h1>

            <ol>
                {
                    a.map(
                        (value,index)=> <li key={index}>
                            {value}
                        </li>
                    )
                }
            </ol>

            <form onSubmit={load}>
                <input type="text" placeholder="enter name here" value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type="submit" />
            </form>

            <table>
                <tr>
                    <th>Sno</th>
                    <th>Name</th>
                </tr>
                {
                    data.map(
                        (value,index)=> <tr>
                            <td>
                                {index+1}
                            </td>
                            <td>
                                {value}
                            </td>
                        </tr>
                    )
                }
            </table>
        </>
    )
}