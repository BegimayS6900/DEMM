import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { useTranslation } from "react-i18next"; // 👈 Добавили i18n

const ShopPage = () => {
    const { t } = useTranslation('translation'); // 👈 Инициализация i18n

    // Данные магазинов теперь динамически извлекаются из файлов локализации
    const shopLocations = [
        { 
            city: t('shop.storeVefaCity'), 
            address: t('shop.storeVefaAddress'), 
            hours: t('shop.storeVefaHours'), 
            phone: "+996 703 42-79-92" 
        },
        { 
            city: t('shop.storeSadygalievaCity'), 
            address: t('shop.storeSadygalievaAddress'), 
            hours: t('shop.storeSadygalievaHours'), 
            phone: "+996 XXX XXX-XXX" 
        },
        { 
            city: t('shop.store7MkrCity'), 
            address: t('shop.store7MkrAddress'), 
            hours: t('shop.store7MkrHours'), 
            phone: "+996 XXX XXX-XXX" 
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-bold text-[#213F74] mb-8 border-b pb-2">
                {t('shop.title')}
            </h1>
            <p className="text-gray-600 mb-6">
                {t('shop.subtitle')}
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {/* Левая колонка - Список магазинов */}
                <div className="lg:col-span-1 xl:col-span-2">
                    <ul className="space-y-6">
                        {shopLocations.map((shop, index) => (
                            <li 
                                key={index} 
                                className="bg-white p-6 border border-[#213F74] rounded-xl shadow-lg hover:shadow-xl transition duration-300"
                            >
                                <h2 className="text-2xl font-bold text-[#213F74] mb-2">
                                    {shop.city}
                                </h2>
                                <div className="space-y-2 text-gray-700">
                                    <p className="flex items-center gap-2">
                                        <MapPin size={18} className="text-[#C6BCB2]" />
                                        <span className="font-medium">{shop.address}</span>
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <Clock size={18} className="text-[#C6BCB2]" />
                                        <span>{shop.hours}</span>
                                    </p>
                                    <a 
                                        href={`tel:${shop.phone.replace(/[\s-]/g, '')}`} 
                                        className="flex items-center gap-2 text-blue-800 hover:text-blue-600 font-semibold transition"
                                    >
                                        <Phone size={18} className="text-[#C6BCB2]" />
                                        <span>{shop.phone}</span>
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Правая колонка - Карта */}
                <div className="lg:col-span-2 xl:col-span-2">
                    <div className="h-96 w-full bg-gray-200 rounded-xl shadow-inner border border-gray-300 flex items-center justify-center p-4">
                        <div className="text-center text-gray-500">
                            <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                            <p className="font-semibold text-lg">
                                {t('shop.mapTitle')}
                            </p>
                            <p className="text-sm">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.721886048754!2d74.60689467613506!3d42.85760527115115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb633eb4a865f%3A0xda48af2b2a2e4b59!2z0JLQtdGE0LAg0KbQtdC90YLRgA!5e0!3m2!1sru!2skg!4v1760077151697!5m2!1sru!2skg" width="600" height="450"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ShopPage;