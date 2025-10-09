import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
// 💡 Добавлен useTranslation
import { useTranslation } from 'react-i18next'; 
import { fetchShopItems } from '../../axios/index';
import { CartContext } from '../../context/CartContext'; 
import { ShoppingCart, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'; 

const Details = () => {
    // 💡 Инициализация useTranslation
    const { t } = useTranslation('translation');
    
    const { id } = useParams();
    const { addToCart, removeFromCart, cartItems } = useContext(CartContext); 
    
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0); 

    // Проверяем, находится ли текущий товар в корзине
    const isItemInCart = cartItems.some(cartItem => cartItem.id == item?.id);

    useEffect(() => {
        // Логика загрузки данных
        fetchShopItems()
            .then(response => {
                const foundItem = response.data.find(item => item.id == id);

                if (foundItem) {
                    setItem(foundItem);
                    setActiveIndex(0); 
                } else {
                    // 💡 Перевод: Товар не найден
                    setError(t("details.errorNotFound"));
                }
                setLoading(false);
            })
            .catch(() => {
                // 💡 Перевод: Ошибка при загрузке данных
                setError(t("details.errorLoading"));
                setLoading(false);
            });
    }, [id, t]); // 💡 Добавлен t в зависимости, чтобы избежать ESLint предупреждения
    
    useEffect(() => {
        // Сброс активного индекса, если изображений стало меньше
        if (item && item.image && item.image.length > 0) {
            if (activeIndex >= item.image.length) {
                setActiveIndex(0);
            }
        }
    }, [item, activeIndex]);

    const nextSlide = () => {
        if (!item || !item.image) return;
        setActiveIndex((prevIndex) => 
            (prevIndex + 1) % item.image.length
        );
    };

    const prevSlide = () => {
        if (!item || !item.image) return;
        setActiveIndex((prevIndex) => 
            (prevIndex - 1 + item.image.length) % item.image.length
        );
    };

    const handleCartClick = () => {
        if (!item) return;

        if (isItemInCart) {
            removeFromCart(item.id);
        } else {
            addToCart(item);
        }
    };

    if (loading) return <div className="text-center py-10 text-gray-500">
        {/* 💡 Перевод: Загрузка... */}
        {t("details.loading")}
    </div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;
    if (!item) return null;

    const originalPrice = Number(item.price);
    const discount = Number(item.skidka) || 0;
    const discountedPrice = originalPrice - (originalPrice * discount / 100);

    const hasImages = item.image && item.image.length > 0;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 bg-white">
            {/* АДАПТАЦИЯ: Размер заголовка уменьшен для мобильных устройств */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#213F74] font-bold mb-6 lg:mb-8">
                {item.name || item.proizvoditel}
            </h1>

            {/* АДАПТАЦИЯ: Уменьшен gap на маленьких экранах */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                
                {/* === БЛОК ГАЛЕРЕИ (Tailwind + React) === */}
                <div className="flex flex-col gap-4">
                    {/* Главное изображение */} 
                    {/* АДАПТАЦИЯ: Убран фиксированный h-96, использовано aspect-ratio для адаптации высоты */}
                    <div className="relative border rounded-lg overflow-hidden shadow-lg w-full aspect-[4/3] lg:h-96 lg:aspect-auto">
                        {hasImages ? (
                            <div className="w-full h-full relative">
                                <img
                                    src={item.image[activeIndex]} 
                                    alt={`${item.name || item.proizvoditel} ${activeIndex + 1}`}
                                    className="w-full h-full object-cover transition-opacity duration-300"
                                />
                                
                                {/* Кнопки навигации: размеры и отступы адаптированы для тач-скринов */}
                                {item.image.length > 1 && (
                                    <>
                                        <button 
                                            onClick={prevSlide}
                                            className="absolute top-1/2 left-2 sm:left-4 transform -translate-y-1/2 bg-white/70 hover:bg-white p-2 sm:p-3 rounded-full shadow-md z-10 transition"
                                            // 💡 Перевод: Предыдущее изображение
                                            aria-label={t("details.prevImage")}
                                        >
                                            <ChevronLeft size={20} className="sm:size-6 text-[#213F74]"/>
                                        </button>
                                        <button 
                                            onClick={nextSlide}
                                            className="absolute top-1/2 right-2 sm:right-4 transform -translate-y-1/2 bg-white/70 hover:bg-white p-2 sm:p-3 rounded-full shadow-md z-10 transition"
                                            // 💡 Перевод: Следующее изображение
                                            aria-label={t("details.nextImage")}
                                        >
                                            <ChevronRight size={20} className="sm:size-6 text-[#213F74]"/>
                                        </button>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                                {/* 💡 Перевод: Нет изображения */}
                                {t("details.noImage")}
                            </div>
                        )}
                        
                        {/* Блок скидки */}
                        {item.skidka && discount > 0 && (
                            <span className="absolute top-4 left-4 z-10 bg-red-600 text-white text-sm sm:text-md font-semibold px-2 sm:px-3 py-1 rounded-full shadow-md">
                                -{item.skidka}%
                            </span>
                        )}
                    </div>

                    {/* Миниатюры (Галерея) */}
                    {hasImages && item.image.length > 1 && (
                        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
                            {item.image.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt={`Thumbnail ${index + 1}`}
                                    // АДАПТАЦИЯ: Размер миниатюр адаптирован
                                    className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md cursor-pointer border-2 transition duration-200 flex-shrink-0 ${
                                        index === activeIndex ? 'border-[#213F74] shadow-md' : 'border-gray-300 hover:border-gray-500'
                                    }`}
                                    onClick={() => setActiveIndex(index)} 
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* === БЛОК ИНФОРМАЦИИ И КНОПОК === */}
                <div className="flex flex-col">
                    <div className="mb-6 lg:mb-8 border-b pb-4">
                        <p className="text-gray-600 mb-2 text-base sm:text-lg">
                            {/* 💡 Перевод: Производитель: */}
                            {t("details.manufacturer")} <span className="font-semibold text-[#213F74]">{item.proizvoditel}</span>
                        </p>
                        <p className="text-gray-600 mb-2 text-base">
                            {/* 💡 Перевод: Коллекция: */}
                            {t("details.collection")} <span className="font-medium">{item.kollekciya}</span>
                        </p>
                        <p className="text-gray-600 mb-2 text-base">
                            {/* 💡 Перевод: Артикул: */}
                            {t("details.artikul")} <span className="font-medium">{item.artikul}</span>
                        </p>
                        <p className="text-gray-600 mb-2 text-base">
                            {/* 💡 Перевод: Цвет: */}
                            {t("details.color")} <span className="font-medium">{item.color}</span>
                        </p>
                    </div>

                    {/* ЦЕНА */}
                    <div className="flex flex-col items-start mb-6 lg:mb-8">
                        {discount > 0 && (
                            <div className="text-sm text-gray-500 line-through mb-1">
                                {originalPrice.toLocaleString('ru-RU')} ₽
                            </div>
                        )}
                        {/* АДАПТАЦИЯ: Размер основной цены адаптирован */}
                        <div className="text-3xl sm:text-4xl font-extrabold text-red-600">
                            {discountedPrice.toLocaleString('ru-RU')} ₽
                        </div>
                        {discount > 0 && (
                            <p className="text-green-600 text-sm mt-1">
                                {/* 💡 Перевод: Вы экономите: */}
                                {t("details.save")} {(originalPrice - discountedPrice).toLocaleString('ru-RU')} ₽
                            </p>
                        )}
                    </div>

                    {/* КНОПКА КОРЗИНА: УСЛОВНЫЙ РЕНДЕРИНГ */}
                    <button 
                        onClick={handleCartClick}
                        // АДАПТАЦИЯ: Кнопка всегда 100% ширины на мобильных и планшетах, на desktop ограничена 3/4
                        className={`flex items-center justify-center gap-2 w-full lg:w-3/4 px-6 py-3 text-base sm:text-lg font-bold text-white rounded-full shadow-xl transition duration-300 transform hover:scale-[1.01] ${
                            isItemInCart 
                                ? 'bg-green-600 hover:bg-green-700' 
                                : 'bg-[#213F74] hover:bg-[#002D79]' 
                        }`}
                    >
                        {isItemInCart ? (
                            <>
                                <Trash2 size={24} />
                                {/* 💡 Перевод: Удалить из корзины */}
                                {t("details.removeFromCart")}
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={24} />
                                {/* 💡 Перевод: Добавить в корзину */}
                                {t("details.addToCart")}
                            </>
                        )}
                    </button>
                    
                    {/* Дополнительная информация */}
                    <div className="mt-6 sm:mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#213F74] mb-2">
                            {/* 💡 Перевод: Описание */}
                            {t("details.descriptionTitle")}
                        </h3>
                        <p className="text-gray-700 text-sm sm:text-base">
                            {/* 💡 Перевод: Описание товара */}
                            {t("details.descriptionText")}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Details;