import react from "react";
import "./Header.css";

function Header() {
  return (
    <>
      <header>
        <ul className="headerList">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </header>
    </>
  );
}

export default Header;
