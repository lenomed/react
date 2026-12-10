  const studio = "Peak Fitness Studio";
  const year = new Date().getFullYear();
  function App(){
    return (
        <><h1 className='title'>{studio}</h1>
        <p>Stay fit at all times, with our small group classes.</p>
        <p>&copy; {year} {studio}. All rights reserved.</p>
      </>
    )
  }

  export default App;