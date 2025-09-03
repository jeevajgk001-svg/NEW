import './App.css'
import Effect from './Hooks/Effect'
import { Routes,Route } from 'react-router-dom'
// import Jeeva_App from './jeeva'
// import State from './Hooks/State'
// import Effect from './Hooks/Effect'
// import React from 'react'
// import Timer from './Hooks/A'
// import Ref from './useRef/Ref'
// import Context from './useRef/useContext/Context'
import Reducer from './useRef/useContext/useReducer/Reducer'
import Form from './Reactforms/Form'
import Map from './mapfunction/Map'
import Parent from './props/Parent'
import Create from './CRUD/Create'

function App() {

  return (
    <>
     {/* <h1>Hellow  World</h1> */}
     {/* <State /> */}
     {/* <div className='App'>
     <Timer duration={2*24*60*60*1000}/>
     </div> */}

     {/* <Effect /> */}
     {/* <Context />
     <Ref /> */}

     {/* < Reducer /> */}

     <Routes>
      <Route index element={<Effect/>}/>
     
     <Route path="/form" element={<Form/>}/>
     <Route path="/map" element={<Map/>}/>
     <Route path="/props" element={<Parent/>}/>
     <Route path='/create' element={<Create />}/>
    
     </Routes>

    </>
  )
}

export default App