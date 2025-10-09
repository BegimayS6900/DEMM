import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, X, ShoppingCart } from "lucide-react";
import { FavoritesContext } from "../../context/FavoritesContext";
import { CartContext } from "../../context/CartContext";

// Цвета, согласованные с NavBar и CartPage:
const PRIMARY_COLOR = "#213F74"; // Темно-синий
const ACCENT_COLOR = "#C6BCB2"; // Светло-серый/бежевый

// --- Основной компонент страницы Избранного ---
const FavoritesPage = () => {
  const { t } = useTranslation('translation');
  const { favoritesItems, removeFromFavorites } = useContext(FavoritesContext);

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      {/* ИСПРАВЛЕНИЕ: Используем инлайн-стиль для корректного отображения цвета на всех устройствах.
          АДАПТАЦИЯ: Заголовок уменьшен на sm (<768px). */}
      <h1 
        className={`text-3xl md:text-4xl font-extrabold mb-6 md:mb-8 border-b-4 pb-3 inline-block`}
        style={{ color: PRIMARY_COLOR, borderColor: ACCENT_COLOR }}
      >
        {t('favorites.title')} ({favoritesItems.length})
      </h1>

      {favoritesItems.length === 0 ? (
        // АДАПТАЦИЯ: Меньше padding и иконка на sm
        <div className="text-center p-8 sm:p-16 bg-white border-2 border-dashed border-gray-300 rounded-xl shadow-lg">
          <Heart size={48} className="sm:size-64 text-gray-400 mx-auto mb-6" />
          <p className="text-xl sm:text-2xl text-gray-700 font-semibold mb-4">
            {t('favorites.emptyTitle')}
          </p>
          <Link
            to="/smesiteli"
            className={`mt-4 inline-block text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 hover:bg-opacity-90`}
            // ИСПРАВЛЕНИЕ: Используем инлайн-стиль для цвета фона
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            {t('favorites.emptyCta')}
          </Link>
        </div>
      ) : (
        // Список товаров в Избранном
        <div className="space-y-4 sm:space-y-6">
          {favoritesItems.map((item) => (
            <FavoriteItem
              key={item.id}
              item={item}
              remove={removeFromFavorites}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Компонент одного товара в Избранном ---
const FavoriteItem = ({ item, remove }) => {
  const { t } = useTranslation('translation');
  const PRIMARY_COLOR = "#213F74";

  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(item);
    remove(item.id);
  };

  return (
    // АДАПТАЦИЯ: Компоновка становится вертикальной на sm (flex-col)
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">

      {/* Информация о товаре */}
      <Link to={`/item/${item.id}`} className="flex items-start sm:items-center flex-1 min-w-0 w-full mb-4 sm:mb-0">
        <img
          src={
            Array.isArray(item.image)
              ? item.image[0]
              : item.image || "https://via.placeholder.com/100x100?text=Aqua"
          }
          alt={item.name}
          // АДАПТАЦИЯ: Меньший размер изображения на sm
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover mr-4 sm:mr-6 rounded-lg border border-gray-200 flex-shrink-0"
        />
        <div className="truncate py-1">
          {/* АДАПТАЦИЯ: Меньший размер текста на sm */}
          <p className="font-bold text-lg sm:text-xl text-gray-900 truncate mb-1">
            {item.name}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">{t('details.artikul')} {item.artikul}</p>
          
          {/* ИСПРАВЛЕНИЕ: Используем инлайн-стиль для цвета цены */}
          <p 
            className={`font-extrabold text-base sm:text-lg mt-2`}
            style={{ color: PRIMARY_COLOR }}
          >
            {item.price.toLocaleString("ru-RU")} ₽
          </p>
        </div>
      </Link>

      {/* Кнопки действий */}
      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto ml-0 sm:ml-6 flex-shrink-0">

        {/* Кнопка "Добавить в корзину" */}
        <button
          onClick={handleAddToCart}
          // ИСПРАВЛЕНИЕ: Используем инлайн-стиль для цвета фона кнопки
          className={`py-2 px-3 sm:px-4 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition flex items-center justify-center gap-1 flex-1 sm:flex-none`}
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          {/* ИСПРАВЛЕНИЕ: Фиксируем размер иконки 20px на десктопе (sm:size-5) */}
          <ShoppingCart size={18} className="sm:size-5" /> 
          <span className="hidden sm:inline-block"> 
             {t('favorites.moveToCart')}
          </span>
        </button>

        {/* Кнопка удаления */}
        <button
          onClick={() => remove(item.id)}
          // ИСПРАВЛЕНИЕ: Фиксируем размер иконки 24px на десктопе (sm:size-6)
          className="text-gray-400 hover:text-red-600 transition p-2 rounded-lg hover:bg-red-50 flex-shrink-0"
          aria-label={t('favorites.remove')} 
        >
          <X size={22} className="sm:size-6" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default FavoritesPage;