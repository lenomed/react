import { useState } from "react";
import "./App.css";

function Greeting({name, age}) {
  return <h1>Hello, I am {name}!, and i am {age} years old.</h1>;
}

function App() {
  const [name, setName] = useState("");

 function handleChange(event) {
    const name = event.target.value;
    setName(name);
    console.log(name);
  }
  return (
    <div>
       <input type="text" placeholder="Enter your name" onChange= {handleChange} />
    </div>
  );
}

// COMPONENT = Function that returns JSX

export default App;