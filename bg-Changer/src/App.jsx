import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor] = useState("white")

  return (
    <>
       <div className="home" style={{backgroundColor:color,height:"100vh"}}>
        
         <div className="btn">

           <button className="red" onClick={()=> setColor("red")}>Red</button>
          <button className="blue" onClick={()=> setColor("Blue")} >Blue</button>
          <button className="olive" onClick={()=> setColor("olive")}>Olive</button>
          <button className="green" onClick={()=> setColor("green")}>Green</button>
          <button className="black" onClick={()=> setColor("black")}>Black</button>
          <button className="orange" onClick={()=> setColor("orange")}>Orange</button>
         </div>
         
       </div>
    </>
  )
}

export default App
