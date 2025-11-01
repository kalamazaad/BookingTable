import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h2>Little Lemon</h2>
      <nav>
        <a href="#home">Home</a>
        <a href="#booking">Book Table</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
