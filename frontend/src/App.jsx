import React from 'react'
import Signup from './pages/Signup'
import Login from "./pages/Login"
import {Route,Routes} from  "react-router-dom"
function App() {
  return (
    
    <> 
    <Routes>
     <Route path='/Signup' element={<Signup/>}/>
     <Route path='/Login' element={<Login/>}/>
     <Route path='*' element={<Login/>}/>
      

    </Routes>
     
    </>
  )
}

export default App