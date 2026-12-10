import "./App.css";

function Greeting({name, age}) {
  return <h1>Hello, I am {name}!, and i am {age} years old.</h1>;
}

function App() {
  const name = "Pedro";
  const age = 24;

  return (
    <div>
          <Greeting name={name} age={age} />
          <Greeting name="Maria" age={25} />
          <Greeting name="João" age={30} />
          <Greeting name="Ana" age={28} />
          <Greeting name="Carlos" age={35} />
        </div>
      );
    
}

// COMPONENT = Function that returns JSX

export default App;