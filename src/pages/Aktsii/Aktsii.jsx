import React, { useEffect, useState, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchShopItems } from '../../axios/index';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { FavoritesContext } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';

const Aktsii = () => {
    const { t } = useTranslation('translation');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
    const { favoritesItems, addToFavorites, removeFromFavorites, isFavorite } = useContext(FavoritesContext);

    useEffect(() => {
        fetchShopItems()
            .then(response => {

                const discountedItems = response.data.filter(item => item.skidka && Number(item.skidka) > 0);
                setItems(discountedItems);
                setLoading(false);
            })
            .catch(() => {
                setError(t('details.errorLoading')); 
                setLoading(false);
            });
    }, [t]);


    const isItemInCart = (itemId) => {
        return cartItems.some(cartItem => String(cartItem.id) === String(itemId));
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


    if (loading) return <div className="text-center py-10 text-gray-500">{t('details.loading')}</div>;

    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    if (items.length === 0) {

        return <div className="text-center py-10 text-gray-700 text-xl">{t('Aktsii.noItems', 'Сейчас нет акционных товаров.')}</div>; 
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            <h1 className="text-5xl text-[#213F74] font-bold mb-6">{t('Aktsii')}</h1>
            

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
                                            src={Array.isArray(item.image) ? item.image[0] : item.image}
                                            alt={item.name || item.proizvoditel}
                                            className="w-full h-80 object-cover" 
                                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x320/808080/FFFFFF?text=No+Image"; }}
                                        />
                                    )}

                                    <button
                                        className="absolute top-2 left-2 bg-white rounded-full p-1 hover:bg-gray-100 shadow-md z-10"
                                        onClick={(e) => handleToggleFavorite(e, item)}
                                        aria-label={t(isInFavorites ? 'favorites.remove' : 'favorites.add')}
                                    >
                                        <Heart
                                            size={24}
                                            fill={isInFavorites ? '#FF0000' : 'none'}
                                            stroke={isInFavorites ? '#FF0000' : '#000'}
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                    {discount > 0 && (
                                        <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded z-10">
                                            -{item.skidka}%
                                        </span>
                                    )}
                                </div>

                                <div className="p-4 flex flex-col flex-grow">
                                    <h2 className="text-lg font-semibold mb-1 group-hover:text-[#213F74] transition duration-200">{item.name || item.proizvoditel}</h2>
                                    <p className="text-gray-600 text-sm mb-3">
                                        {t('details.manufacturer')}: <span className="font-medium">{item.proizvoditel}</span>
                                    </p>

                                    <div className="mt-auto mb-3">
                                        {discount > 0 && (
                                            <div className="text-sm text-gray-500 line-through">
                                                {originalPrice.toLocaleString('ru-RU')} ₽
                                            </div>
                                        )}
                                        <div className="text-xl font-bold text-red-600"> 
                                            {discountedPrice.toLocaleString('ru-RU')} ₽
                                        </div>
                                    </div>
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
                                                {t('details.removeFromCart')}
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart size={18} />
                                                {t('details.addToCart')}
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

export default Aktsii;