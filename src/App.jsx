import { useState } from 'react'

import './App.css'

function App() {
  const [ height ,setHeight ] = useState("");
  const [ weight, setWeight ] = useState("");
    const [ bmi, setbmi ] = useState(null);
 
    function calbmi()
    {
      const h = height/100;
      const re = (weight/(h*h));
      setbmi(re);
    }
 
  return (
    <>
    <div style={{ textAlign:"center" , marginTop:"50px"}}>
      <h1> BMI Calculator</h1>
      <input type='number' value={weight} placeholder='enter weight in kgs' onChange={(e)=>setWeight(e.target.value)}/>
      <br></br>
      <input type='number' value={height} placeholder='enter height in m' onChange={(e)=>setHeight(e.target.value)}/>
      <br>
      </br>
      <button onClick={calbmi}> Calculate BMI </button>
      {bmi&& <h2> your BMI is {bmi}</h2>}
    </div>
    </>
  )
}

export default App
