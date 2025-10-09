import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

const TopBar = () => {

    const { t, i18n } = useTranslation("translation")

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang.toLowerCase()) // EN => en
    }


    const { isAuthenticated, user } = useContext(AuthContext);

    const PRIMARY_COLOR = "#213F74";

    return (
        <div className="bg-gray-100 text-sm text-gray-600 border-b">
            <div className="container mx-auto flex justify-between items-center px-4 py-2 max-w-7xl">
                {/* Левый блок */}
                <div className="flex gap-6">
                    <Link to="/about" className={`hover:text-[${PRIMARY_COLOR}]`}>{t("AboutUsPage")}</Link>
                    <Link to="/shop" className={`hover:text-[${PRIMARY_COLOR}]`}>{t("ShopPage")}</Link>
                </div>

                {/* Правый блок (Авторизация и Язык) */}
                <div className="flex gap-4 items-center">
                    <select onChange={(e) => changeLanguage(e.target.value)}>
                        <option value="ru">RU</option>
                        <option value="en">EN</option>
                        <option value="kg">KG</option>
                    </select>
                    {isAuthenticated ? (
                        <>
                            {/* Если пользователь авторизован */}
                            <Link to="/profile" className={`hover:text-[${PRIMARY_COLOR}] font-semibold`}>
                                {t("ProfilePage")} ({user?.name || 'Профиль'})
                            </Link>
                        </>
                    ) : (
                        <>
                            {/* Если пользователь НЕ авторизован */}
                            <Link to="/login" className={`hover:text-[${PRIMARY_COLOR}]`}>{t("logIn")}</Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TopBar;