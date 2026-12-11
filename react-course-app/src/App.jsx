import {usestate} from 'react';
import './App.css';
import {Link, Routes, Route} from 'react-router-dom';
function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the home page of our application.</p>
    </div>
  );
}

function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
      <p>This is the about page of our application.</p>
    </div>
  );
}

function App() {
  return <div> 
       <nav style ={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<p>Page Not Found</p>} />
    </Routes> 
    <footer>
      <p>&copy; 2023 My App. All rights reserved.</p>
    </footer>
    </div>;
}

export default App;