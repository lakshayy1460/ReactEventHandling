import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    alert("I am clicked.")
  }

  function handleMouseOver() {
    alert("Para ke upar mouse lekar aaye ho")
  }

  function handleInputChange(e) {
    console.log("Value till now is: ",e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Form submit kardu kya?")
  }

  return (
    <div>
      <button onClick={() => alert("I am clicked...")}>
        Click me
      </button>


      {/* <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleInputChange}/>
      <button type='submit'>Submit</button> 
      </form> */}

      {/* <p onMouseOver={handleMouseOver} style={{border: "1px solid red"}}>
        I am para 
      </p>

      <button onClick={handleClick}>
        Click me
      </button> */}
    </div>
  )
}

export default App
