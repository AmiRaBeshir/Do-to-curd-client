import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <nav className="nav_bar">
      <Link className="nav_link" to="/">
        Home
      </Link>
      <Link to="/about" className="nav-link">
        About
      </Link>

      {user ? (
        <>
          <Link className="nav_link" to="/tasks">
            Tasks
          </Link>

          <span>Welcome {user?.user?.name}</span>
          <button className="logout_btn" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link className="nav_link" to="/login">
            Login
          </Link>
          <Link className="nav_link" to="/register">
            Register
          </Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
