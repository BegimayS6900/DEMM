import React from "react";
import TopBar from "./TopBar";
import MiddleBar from "./MiddleBar";
import NavBar from "./NavBar";

// Header просто принимает и передает функцию открытия от Layout
// onOpenCallback передается только в MiddleBar (если он там нужен)
const Header = ({ onOpenCallback }) => { 
  return (
    <header>
      {/* 1. TopBar больше НЕ принимает onOpenCallback */}
      <TopBar /> 
      
      {/* 2. Передаем onOpenCallback в MiddleBar (оставлено на всякий случай) */}
      <MiddleBar onOpenCallback={onOpenCallback} /> 
      
      <NavBar />
    </header>
  );
};

export default Header;