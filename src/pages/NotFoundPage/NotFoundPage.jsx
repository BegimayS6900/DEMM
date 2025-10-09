// ../pages/NotFoundPage/NotFoundPage.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from "react-i18next"; // 👈 Добавили i18n

const NotFoundPage = () => {
    const { t } = useTranslation('translation'); // 👈 Инициализация i18n
    
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gray-50 text-center p-8">
            {/* Код ошибки 404 остается статичным */}
            <h1 className="text-9xl font-extrabold text-[#C6BCB2]">404</h1> 
            
            {/* 👈 Используем ключ локализации для заголовка */}
            <h2 className="text-4xl font-bold text-[#213F74] mt-4">
                {t('notFound.title', 'Страница не найдена')}
            </h2>
            
            {/* 👈 Используем ключ локализации для сообщения */}
            <p className="text-lg text-gray-600 mt-2">
                {t('notFound.message', 'К сожалению, мы не смогли найти страницу, которую вы ищете.')}
            </p>
            
            <Link 
                to="/" 
                className="mt-8 px-6 py-3 bg-[#213F74] text-white rounded-md text-lg font-medium hover:bg-[#002D79] transition duration-150"
            >
                {/* 👈 Используем ключ локализации для кнопки */}
                {t('notFound.homeCta', 'Перейти на Главную')}
            </Link>
        </div>
    );
};

export default NotFoundPage;