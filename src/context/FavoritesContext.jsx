
import React, { createContext, useState, useEffect } from "react";


export const FavoritesContext = createContext();


export const FavoritesProvider = ({ children }) => {
  const [favoritesItems, setFavoritesItems] = useState(() => {

    const saved = localStorage.getItem("favoritesItems");
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem("favoritesItems", JSON.stringify(favoritesItems));
  }, [favoritesItems]);


  const addToFavorites = (item) => {
    setFavoritesItems((prev) => {

      if (!prev.find((i) => i.id === item.id)) {
        return [...prev, item];
      }
      return prev;
    });
  };


  const removeFromFavorites = (id) => {
    setFavoritesItems((prev) => prev.filter((i) => i.id !== id));
  };


  const isFavorite = (id) => {
    return favoritesItems.some((i) => i.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favoritesItems,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};