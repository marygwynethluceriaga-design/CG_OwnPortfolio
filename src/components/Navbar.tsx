import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <strong>Gwyneth Luceriaga</strong>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/guestbook">Guest Book</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;