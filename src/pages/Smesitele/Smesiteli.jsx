import React, { useEffect, useState, useContext } from 'react';
import { fetchShopItems } from '../../axios/index';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";

const Smesiteli = () => {
    const { t } = useTranslation('translation');

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Контекст корзины
    const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
    
    // Контекст избранного
    const { favoritesItems, addToFavorites, removeFromFavorites, isFavorite } = useContext(FavoritesContext);

    useEffect(() => {
        fetchShopItems()
            .then(response => {
                // Фильтрация: item.id от 1 до 20 для "Смесители"
                const filteredItems = response.data.filter(item => item.id >= 1 && item.id <= 20);
                setItems(filteredItems);
                setLoading(false);
            })
            .catch(() => {
                // Используем ключ локализации для ошибки
                setError(t('smesiteli.error', 'Ошибка при загрузке данных'));
                setLoading(false);
            });
    }, [t]);

    // --- ЛОГИКА ОСТАЕТСЯ ПРЕЖНЕЙ (Ваш первый вариант) ---
    const isItemInCart = (itemId) => {
        return cartItems.some(cartItem => cartItem.id === itemId);
    };

    const handleToggleFavorite = (e, item) => {
        e.preventDefault();
        e.stopPropagation();
        if (isFavorite(item.id)) {
            removeFromFavorites(item.id);
        } else {
            addToFavorites(item);
        }
    };

    const handleCartButtonClick = (e, item) => {
        e.preventDefault();
        e.stopPropagation();
        if (isItemInCart(item.id)) {
            removeFromCart(item.id);
        } else {
            addToCart(item);
        }
    };

    // Используем ключи локализации для сообщений
    if (loading) return <div className="text-center py-10 text-gray-500">{t('smesiteli.loading', 'Загрузка...')}</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    // --- JSX С ВОССТАНОВЛЕННЫМ АДАПТИВНЫМ МАКЕТОМ ---
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-5xl text-[#213F74] font-bold mb-6">
                {t('smesiteli.title', 'Смесители')}
            </h1>

            {/* ВОССТАНОВЛЕННАЯ СЕТКА:
                360px (default): 2 колонки (grid-cols-2)
                768px (sm): 2 колонки (sm:grid-cols-2)
                Десктоп/Компьютерная версия (lg): 4 колонки (lg:grid-cols-4)
            */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map(item => {
                    const isInCart = isItemInCart(item.id);
                    const isInFavorites = isFavorite(item.id); 
                    const originalPrice = Number(item.price);
                    const discount = Number(item.skidka) || 0;
                    const discountedPrice = originalPrice - (originalPrice * discount / 100);

                    return (
                        <Link to={`/item/${item.id}`} key={item.id} className="block group"> 
                            <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full transition duration-300 hover:shadow-xl">
                                <div className="relative">
                                    {item.image && item.image.length > 0 && (
                                        <img
                                            src={item.image[0]}
                                            alt={item.name || item.proizvoditel}
                                            // Возвращаем исходную высоту
                                            className="w-full h-80 object-cover" 
                                        />
                                    )}
                                    
                                    {/* КНОПКА СЕРДЕЧКО */}
                                    <button
                                        // Возвращаем сердечко слева, как в вашем первом варианте
                                        className="absolute top-2 left-2 bg-white rounded-full p-1 hover:bg-gray-100 shadow-md z-10"
                                        onClick={(e) => handleToggleFavorite(e, item)}
                                        aria-label={t(isInFavorites ? 'smesiteli.removeFavorite' : 'smesiteli.addFavorite')}
                                    >
                                        <Heart
                                            size={24}
                                            fill={isInFavorites ? '#FF0000' : 'none'}
                                            stroke={isInFavorites ? '#FF0000' : '#000'}
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                    
                                    {/* БЕЙДЖИКИ (Скидка) */}
                                    {item.skidka && Number(item.skidka) > 0 && (
                                        // Скидка справа, как в вашем первом варианте
                                        <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded z-10">
                                            -{item.skidka}%
                                        </span>
                                    )}
                                </div>

                                <div className="p-4 flex flex-col flex-grow">
                                    <h2 className="text-lg font-semibold mb-1 group-hover:text-[#213F74] transition duration-200">
                                        {item.name || item.proizvoditel}
                                    </h2>
                                    <p className="text-gray-600 text-sm mb-3">
                                        {t('smesiteli.manufacturer', 'Производитель:')}{' '}
                                        <span className="font-medium">{item.proizvoditel}</span>
                                    </p>

                                    <div className="mt-auto mb-3">
                                        {discount > 0 && (
                                            <div className="text-sm text-gray-500 line-through">
                                                {originalPrice.toLocaleString('ru-RU')} ₽
                                            </div>
                                        )}
                                        {/* Возвращаем красный цвет для цены со скидкой, как в первом варианте */}
                                        <div className="text-xl font-bold text-red-600">
                                            {discountedPrice.toLocaleString('ru-RU')} ₽
                                        </div>
                                    </div>

                                    {/* ОСНОВНАЯ КНОПКА - переключатель "Добавить" / "Удалить" */}
                                    <button
                                        onClick={(e) => handleCartButtonClick(e, item)}
                                        className={`flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-bold text-white rounded-full shadow transition duration-300 ${
                                            isInCart 
                                                ? 'bg-green-600 hover:bg-green-700' 
                                                : 'bg-[#213F74] hover:bg-[#002D79]' 
                                        }`}
                                    >
                                        {isInCart ? (
                                            <>
                                                <Trash2 size={18} />
                                                {t('smesiteli.removeCart', 'Удалить')}
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={18} />
                                                {t('smesiteli.addCart', 'Добавить')}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default Smesiteli;