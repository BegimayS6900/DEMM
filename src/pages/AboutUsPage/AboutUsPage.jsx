import React from "react";
// 💡 Добавлен useTranslation
import { useTranslation } from 'react-i18next'; 

const AboutUsPage = () => {
    // 💡 Инициализация useTranslation
    const { t } = useTranslation('translation');
    
    return (
        <div className="bg-gray-100 py-12 px-6">
            <div className="max-w-7xl mx-auto">
                {/* 💡 Перевод: Заголовок "О нас" */}
                <h1 className="text-4xl font-semibold text-gray-800 mb-6">
                    {t("aboutPage.title")}
                </h1>
                <p className="text-lg text-gray-600 mb-12">
                    {/* 💡 Перевод: Вводный текст */}
                    {t("aboutPage.intro")}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        {/* 💡 Перевод: Заголовок "Миссия" */}
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            {t("aboutPage.missionTitle")}
                        </h2>
                        <p className="text-lg text-gray-600 mb-4">
                            {/* 💡 Перевод: Текст миссии, часть 1 */}
                            {t("aboutPage.missionText1")}
                        </p>
                        <p className="text-lg text-gray-600">
                            {/* 💡 Перевод: Вводный текст для списка миссии */}
                            {t("aboutPage.missionListIntro")}
                        </p>
                        <ul className="list-disc pl-6 text-lg text-gray-600 mt-4">
                            {/* 💡 Переводы: Пункты списка миссии */}
                            <li>{t("aboutPage.missionItem1")}</li>
                            <li>{t("aboutPage.missionItem2")}</li>
                            <li>{t("aboutPage.missionItem3")}</li>
                            <li>{t("aboutPage.missionItem4")}</li>
                            <li>{t("aboutPage.missionItem5")}</li>
                            <li>{t("aboutPage.missionItem6")}</li>
                        </ul>
                    </div>

                    <div>
                        <div className="relative">
                            <img
                                src="https://rsv.ru/blog/wp-content/uploads/2023/06/2-1-918x516.jpg"
                                alt={t("aboutPage.teamImageAlt")} // 💡 Перевод alt-текста
                                className="rounded-lg shadow-lg w-full h-auto object-cover"
                            />
                            <div className="absolute bottom-4 left-4 bg-gray-800 text-white py-2 px-4 rounded-md">
                                {/* 💡 Перевод: Наша команда */}
                                <h3 className="text-xl font-bold">{t("aboutPage.teamTitle")}</h3>
                            </div>
                        </div>
                        {/* 💡 Перевод: Заголовок "Цели компании" */}
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">
                            {t("aboutPage.goalsTitle")}
                        </h2>
                        <p className="text-lg text-gray-600 mb-4">
                            {/* 💡 Перевод: Вводный текст для списка целей */}
                            {t("aboutPage.goalsListIntro")}
                        </p>
                        <ul className="list-disc pl-6 text-lg text-gray-600 mt-4">
                            {/* 💡 Переводы: Пункты списка целей */}
                            <li>{t("aboutPage.goalItem1")}</li>
                            <li>{t("aboutPage.goalItem2")}</li>
                            <li>{t("aboutPage.goalItem3")}</li>
                            <li>{t("aboutPage.goalItem4")}</li>
                            <li>{t("aboutPage.goalItem5")}</li>
                            <li>{t("aboutPage.goalItem6")}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12">
                    {/* 💡 Перевод: Заголовок "Генеральный директор" */}
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        {t("aboutPage.ceoTitle")}
                    </h2>
                    <div className="flex justify-center items-center space-x-6 mb-4">
                        <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR00VzZC3Fb2gdZwgdvbP63JHoAQtAXp3MhkA&s"
                            alt={t("aboutPage.ceoName")} // 💡 Перевод alt-текста
                            className="rounded-full w-32 h-32 object-cover shadow-md"
                        />
                        <p className="text-lg text-gray-600">
                            {/* 💡 Перевод: Подпись генерального директора */}
                            {t("aboutPage.ceoCaption")} <strong>{t("aboutPage.ceoName")}</strong>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;