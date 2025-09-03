import { demo } from "./Context"
export default function Two(){
    return(
        <>
            <demo.Consumer>
                {
                    a=>
                        <h1>
                            {a}
                        </h1>
                }
            </demo.Consumer>
        </>
    )
}