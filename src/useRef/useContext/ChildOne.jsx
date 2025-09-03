import { demo } from "./Context"
export default function  ChildOne(){
    return(
        <>
            <h2>
                One
            </h2>
            <demo.Consumer>
                {
                    a=> <p>
                        {a}
                    </p>
                }
            </demo.Consumer>
        </>
    )
}