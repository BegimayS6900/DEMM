import React from "react";
import { useTranslation } from "react-i18next";
import logo from "../../../public/logo.svg"
// Удален импорт FaWhatsapp, так как он вызывает ошибку

// Инлайн-SVG для иконки WhatsApp
const WhatsappIcon = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 448 512" 
        {...props}
    >
        <path 
            fill="currentColor" 
            d="M380.9 97.1C339.2 55.4 283.8 32 227.3 32 121.7 32 32 121.7 32 227.3c0 39.8 11.4 78.4 33 112.4L31 464l102.7-34.1c32.7 17.8 70 27.2 104.9 27.2 105.6 0 195.3-90.1 195.3-195.3 0-56.5-22.1-111-63.7-152.6zM227.3 430.4c-31 0-61.1-9.4-86.8-26.2L116 400l-28.5 9.4 9.6-27.7 5.7-16.4c-20.9-31.9-32.3-69.4-32.3-110.1C91 146.4 153.2 91 227.3 91c40.5 0 78.7 15.8 107.5 44.6s44.6 67 44.6 107.5c0 74.1-62.2 136.4-136.4 136.4zm88.4-159.2c-5.1-2.5-30.8-15.1-35.4-16.8-4.6-1.7-7.9-2.5-11.2 2.5s-12.9 16.8-15.8 20.2-5.7 3.8-10.5 1.3c-5.1-2.5-21.5-7.9-41-25.5-15.8-13.6-26.5-30.4-29.6-35.4s-.3-8.3 2.2-10.8c2.2-2.2 4.6-5.7 6.8-8.3 2.5-2.5 3.3-4.2 5.1-7.9s.8-7.5-.3-10.5c-1.3-2.5-11.2-26.8-15.3-36.8-4.2-10.5-8.5-8.9-11.2-9.1-2.5-.3-5.3-.3-8.1-.3s-7.1.8-10.8 3.8c-3.7 3-14.2 13.9-14.2 33.8 0 19.9 14.6 39.3 16.8 42.1s28.6 44.5 69.5 60.9c40.9 16.4 49.3 13.9 58.2 12.9s33.8-13.9 38.6-27.3c4.8-13.9 4.8-25.9 3.3-28.4-1.5-2.5-5.7-4-11.2-6.8z"
        />
    </svg>
);


const Footer = () => {
    // 💡 Используем хук для получения функции t
    const { t } = useTranslation("translation");
    
    // ❌ Константа links удалена по запросу
    /*
    const links = {
        smesiteli: t('Smesiteli', 'Смесители'),
        // ... остальная часть константы удалена
    };
    */

    return (
        <footer className="bg-white border-t border-gray-200">
            {/* Основной контейнер футера */}
            <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-y-8 gap-x-6 md:gap-x-8">

                    {/* 1. Логотип + WhatsApp */}
                    <div className="flex flex-col items-start space-y-4">
                        <img src={logo} alt="" />
                        <a
                            href="https://wa.me/996703427992"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-5 py-3 text-sm sm:text-base bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition shadow-md"
                        >
                            <WhatsappIcon className="mr-2 w-5 h-5 sm:w-6 sm:h-6" /> 
                            {/* 💡 Прямое использование t() */}
                            {t("footer.whatsappButton")}
                        </a>
                    </div>

                    {/* 2. КАТАЛОГ и ДЛЯ КЛИЕНТА */}
                    <div className="grid grid-cols-2 md:col-span-2 gap-4 md:gap-8"> 
                        {/* 2a. Каталог */}
                        <div>
                            {/* 💡 Прямое использование t() */}
                            <h3 className="font-semibold text-lg text-[#213F74] mb-3 border-b border-gray-100 pb-1">
                                {t("footer.catalogTitle")}
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                {/* 💡 Прямое использование t() */}
                                <li><a href="/smesiteli" className="hover:text-[#002D79] transition text-sm">{t("Smesiteli")}</a></li>
                                <li><a href="/dushevye-sistemy" className="hover:text-[#002D79] transition text-sm">{t("DushevyeSistemy")}</a></li>
                                <li><a href="/dushevye-stoiki" className="hover:text-[#002D79] transition text-sm">{t("DushevyeStoiki")}</a></li>
                                <li><a href="/izlivi" className="hover:text-[#002D79] transition text-sm">{t("Izlivi")}</a></li>
                                <li><a href="/aksessuary" className="hover:text-[#002D79] transition text-sm">{t("Aksessuary")}</a></li>
                            </ul>
                        </div>

                        {/* 2b. Для клиента */}
                        <div>
                            {/* 💡 Прямое использование t() */}
                            <h3 className="font-semibold text-lg text-[#213F74] mb-3 border-b border-gray-100 pb-1">
                                {t("footer.forClientTitle")}
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                {/* 💡 Прямое использование t() */}
                                <li><a href="#" className="hover:text-[#002D79] transition text-sm">{t("Aktsii")}</a></li>
                                <li><a href="/about" className="hover:text-[#002D79] transition text-sm">{t("about.title")}</a></li>
                                <li><a href="/oplata" className="hover:text-[#002D79] transition text-sm">{t("footer.delivery")}</a></li>
                                <li><a href="/shop" className="hover:text-[#002D79] transition text-sm">{t("ShopPage")}</a></li>
                            </ul>
                        </div>
                    </div>


                    {/* 3. Подписка и контакты */}
                    <div>
                        <a href="tel:+996703427992" className="block font-semibold text-xl sm:text-lg text-[#213F74]">
                            +996 703 42 79 92
                        </a>
                    </div>
                </div>
            </div>

            {/* Нижняя полоса */}
            <div className="max-w-7xl mx-auto border-t border-gray-200 px-4 py-3 sm:py-4 text-center text-xs sm:text-sm text-gray-500">
                {/* 💡 Прямое использование t() */}
                <p> '© DEMM RUBINETTERIA 2023'</p>
            </div>
        </footer>
    );
};

export default Footer;