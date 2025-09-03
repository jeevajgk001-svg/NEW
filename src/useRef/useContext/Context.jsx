import { createContext } from "react"
import ChildOne from "./ChildOne"
import Two from "./ChildTwo"

export const demo=createContext('')
export default function Context(){
    const user="Jeeva"
    return(
        <>
            <demo.Provider value={user}>
                <ChildOne />
                <Two />
            </demo.Provider>
        </>
    )
}

