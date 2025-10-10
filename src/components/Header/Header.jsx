import React from "react";
import TopBar from "./TopBar";
import MiddleBar from "./MiddleBar";
import NavBar from "./NavBar";

const Header = ({ onOpenCallback }) => { 
  return (
    <header>
      <TopBar /> 
      
      <MiddleBar onOpenCallback={onOpenCallback} /> 
      
      <NavBar />
    </header>
  );
};

export default Header;