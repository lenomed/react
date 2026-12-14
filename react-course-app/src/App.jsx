import { Routes, Route, Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { useState, useContext } from "react";

function Navbar() {
  const { user, logout   } = useContext(AuthContext);
  return (
    <header
      style={{
        padding: "1rem 1.5rem",
        marginBottom: "1rem",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      <div>
       {!user.isAuth ? <Link to='/login'>login</Link> : <button onClick={logout}>Logout</button>}
        
      </div>
    </header>
  );
}

function HomePage() {
  const {user} = useContext(AuthContext);
  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Home</h1>
      {user ?(
        <p>Welcome, {user.name}!</p>
      ) : (
        <p>You are not logged in. Go to the login page to sign in.</p>
      )}
    </div>
  );
}

function ProfilePage() {
  const {user} = useContext(AuthContext);
  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
    </div>
  );
}


function LoginPage() {
  const [name, setName] = useState("");
  const {user, login} =useContext(AuthContext);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    login(name);
  }


  return (
    <div style={{ padding: "0 1.5rem" }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
        <label>
          Name
          <input
            type="text"
            placeholder="Type any name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: "0.5rem" }}
          />
        </label>
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Log in
        </button>
      </form>
      {user.isAuth && <p style={{ marginTop: "1rem" }}>Welcome, {user.name}!</p>}
    </div>
  );
}

export default function App() {
  function login(name) {
    setUser({ name, isAuth: true });
  }
  function logout() {
    setUser({ name: "", isAuth: false });
  }
  const [user, setUser] = useState({name: "", isAuth: false});
  return (
    <div>

        <AuthContext.Provider value={{ user, login, logout }}>
        <Navbar />
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="*"
          element={<h1 style={{ padding: "0 1.5rem" }}>Not Found</h1>}
        />
      </Routes> </AuthContext.Provider>
      
    </div>
  );
}