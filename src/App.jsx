import { useState } from "react"
import React from "react"

function App(){
  const [count, setCount] = useState(0)
  return(
    <div className="main">
      <h1>Brojac aplikacija:</h1>
      <div className="brojac">
        <h1 id="rezultat">{count}</h1>
      </div>
      <div className="buttons">
        <button id="plus" onClick={()=> setCount(count + 1)}>+</button>
        <button id="reset" onClick={()=> setCount(0)}>0</button>
        <button id="minus" onClick={()=>setCount(count-1)}>-</button>
      </div>
    </div>
  )
}
export default App