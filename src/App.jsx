import "./App.css";
import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import Login from "./pages/login";
import Register from "./pages/register";
import Home from "./pages/home";
import Tasks from "./pages/tasks";
import About from "./pages/about";
import Notfound from "./pages/notfound";
import PrivateRoute from "./components/privateroute";
import { useContext } from "react";
import { AuthContext } from "./context/authcontext";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/tasks" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/tasks" replace /> : <Register />}
        />
        <Route
          path="/tasks"
          element={
            <PrivateRoute>
              <Tasks />
            </PrivateRoute>
          }
        />
        <Route path="/about" element={<About />} /> {/* <-- وده الروت */}
        <Route path="*" element={<Notfound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
