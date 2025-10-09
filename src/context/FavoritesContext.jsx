// src/context/FavoritesContext.js
import React, { createContext, useState, useEffect } from "react";

// 1. Создаем контекст для избранного
export const FavoritesContext = createContext();

// 2. Создаем провайдер
export const FavoritesProvider = ({ children }) => {
  const [favoritesItems, setFavoritesItems] = useState(() => {
    // Загружаем избранное из localStorage при старте
    const saved = localStorage.getItem("favoritesItems");
    return saved ? JSON.parse(saved) : [];
  });

  // Сохраняем избранное в localStorage при изменениях
  useEffect(() => {
    localStorage.setItem("favoritesItems", JSON.stringify(favoritesItems));
  }, [favoritesItems]);

  // Добавить в избранное
  const addToFavorites = (item) => {
    setFavoritesItems((prev) => {
      // Проверяем, что товара еще нет в избранном
      if (!prev.find((i) => i.id === item.id)) {
        return [...prev, item];
      }
      return prev;
    });
  };

  // Удалить из избранного
  const removeFromFavorites = (id) => {
    setFavoritesItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Проверить, есть ли товар в избранном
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