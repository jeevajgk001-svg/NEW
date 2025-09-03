import { useState } from "react";
import Child from "./Child";

export default function Parent(){
      
    
  const [darkMode, setDarkMode] = useState(false);
  const user="dinesh";
  
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);

  };

    
    return(
    <>

     <Child value={{user,darkMode, toggleDarkMode}}/>

    
    </>


    )
}