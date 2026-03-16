import "./Navbar.css";
import logo from "../../assets/react.svg";

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={logo} className="nav-logo" alt="logo" />
      <h2>User Dashboard</h2>
    </nav>
  );
};

export default Navbar;