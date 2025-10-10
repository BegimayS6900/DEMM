import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, X, ShoppingCart } from "lucide-react";
import { FavoritesContext } from "../../context/FavoritesContext";
import { CartContext } from "../../context/CartContext";

const PRIMARY_COLOR = "#213F74"; 
const ACCENT_COLOR = "#C6BCB2";

const FavoritesPage = () => {
  const { t } = useTranslation('translation');
  const { favoritesItems, removeFromFavorites } = useContext(FavoritesContext);

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <h1 
        className={`text-3xl md:text-4xl font-extrabold mb-6 md:mb-8 border-b-4 pb-3 inline-block`}
        style={{ color: PRIMARY_COLOR, borderColor: ACCENT_COLOR }}
      >
        {t('favorites.title')} ({favoritesItems.length})
      </h1>

      {favoritesItems.length === 0 ? (
        <div className="text-center p-8 sm:p-16 bg-white border-2 border-dashed border-gray-300 rounded-xl shadow-lg">
          <Heart size={48} className="sm:size-64 text-gray-400 mx-auto mb-6" />
          <p className="text-xl sm:text-2xl text-gray-700 font-semibold mb-4">
            {t('favorites.emptyTitle')}
          </p>
          <Link
            to="/smesiteli"
            className={`mt-4 inline-block text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 hover:bg-opacity-90`}
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            {t('favorites.emptyCta')}
          </Link>
        </div>
      ) : (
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

const FavoriteItem = ({ item, remove }) => {
  const { t } = useTranslation('translation');
  const PRIMARY_COLOR = "#213F74";

  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(item);
    remove(item.id);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">

      <Link to={`/item/${item.id}`} className="flex items-start sm:items-center flex-1 min-w-0 w-full mb-4 sm:mb-0">
        <img
          src={
            Array.isArray(item.image)
              ? item.image[0]
              : item.image || "https://via.placeholder.com/100x100?text=Aqua"
          }
          alt={item.name}
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover mr-4 sm:mr-6 rounded-lg border border-gray-200 flex-shrink-0"
        />
        <div className="truncate py-1">
          <p className="font-bold text-lg sm:text-xl text-gray-900 truncate mb-1">
            {item.name}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">{t('details.artikul')} {item.artikul}</p>
          <p 
            className={`font-extrabold text-base sm:text-lg mt-2`}
            style={{ color: PRIMARY_COLOR }}
          >
            {item.price.toLocaleString("ru-RU")} ₽
          </p>
        </div>
      </Link>


      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto ml-0 sm:ml-6 flex-shrink-0">


        <button
          onClick={handleAddToCart}
          className={`py-2 px-3 sm:px-4 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition flex items-center justify-center gap-1 flex-1 sm:flex-none`}
          style={{ backgroundColor: PRIMARY_COLOR }}
        >
          <ShoppingCart size={18} className="sm:size-5" /> 
          <span className="hidden sm:inline-block"> 
             {t('favorites.moveToCart')}
          </span>
        </button>
        <button
          onClick={() => remove(item.id)}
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