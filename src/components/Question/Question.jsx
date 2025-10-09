import React, { useState, useEffect } from "react";
import { useForm } from "@formspree/react";
import { CheckCircle, XCircle } from 'lucide-react';
import guestion from "../../assets/img/question.jpg";
import { useTranslation } from "react-i18next";

const FORMSPREE_FORM_ID = "mgvnlwez";
const ACCENT_COLOR = "#C6BCB2"; // Определяем ваш акцентный цвет

const Question = ({ onOpenCallback }) => {
    const { t } = useTranslation("translation");
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        consent: false,
    });

    const [state, handleSubmitFormspree, resetForm] = useForm(FORMSPREE_FORM_ID);
    const [validationError, setValidationError] = useState("");

    // Обработка успешной отправки Formspree
    useEffect(() => {
        if (state.succeeded) {
            setFormData({ name: "", phone: "", consent: false });
            if (onOpenCallback) {
                onOpenCallback(true);
            }
            resetForm();
            setValidationError("");
        }
    }, [state.succeeded, onOpenCallback, resetForm]);


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: type === "checkbox" ? checked : value,
        }));
        if (validationError) setValidationError("");
    };

    // Функция валидации
    const validateForm = () => {
        if (!formData.consent) {
            // 💡 Используем t() для перевода ошибки
            setValidationError(t("validation.consent"));
            return false;
        }

        const name = formData.name.trim();
        if (name.length < 2) {
            // 💡 Используем t() для перевода ошибки
            setValidationError(t("validation.nameLength"));
            return false;
        }

        const phone = formData.phone.replace(/[^\d]/g, '');
        if (phone.length < 7) {
            // 💡 Используем t() для перевода ошибки
            setValidationError(t("validation.phoneInvalid"));
            return false;
        }

        setValidationError("");
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        handleSubmitFormspree(e);
    };

    const isProcessing = state.submitting || state.succeeded;

    return (
        <div
            className="bg-cover bg-center py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
            style={{
                backgroundImage: `url(${guestion})`,
            }}
        >
            {/* Слой с градиентом */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(83.34deg, rgba(44, 53, 70, 0.7) 20.87%, rgba(44, 53, 70, 0.4) 77.1%)',
                }}
            ></div>

            {/* ✅ АДАПТАЦИЯ: Заменен 'container' на 'max-w-7xl' для унификации ширины */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">

                <div className="space-y-8 p-8 text-white rounded-lg">
                    <h2 className="text-3xl font-extrabold text-white">
                        {/* 💡 Перевод: Остались вопросы? */}
                        {t("question.title")}
                    </h2>
                    <p className="text-lg text-gray-200">
                        {/* 💡 Перевод: Подзаголовок */}
                        {t("question.subtitle")}
                    </p>

                    {/* Сообщение об ошибке (Formspree ИЛИ ВАЛИДАЦИИ) */}
                    {((state.errors && state.errors.length > 0) || validationError) && (
                        <div className="p-4 bg-red-500/90 text-white rounded-lg">
                            <div className="flex items-center">
                                <XCircle className="w-6 h-6 mr-2 flex-shrink-0" />
                                {/* 💡 Перевод: Ошибка: */}
                                <span className="font-semibold">{t("form.errorTitle")}</span>
                            </div>
                            <p className="text-sm mt-1">
                                {validationError
                                    ? validationError // validationError уже переведен через t() в validateForm
                                    // 💡 Перевод: Ошибка Formspree
                                    : t("form.formspreeError")
                                }
                            </p>
                        </div>
                    )}

                    {/* Форма */}
                    {!state.succeeded && (
                        <form onSubmit={handleSubmit} className="space-y-6 ">

                            {/* Ввод имени */}
                            <div>
                                <label htmlFor="name" className="block text-lg font-medium text-white">
                                    {/* 💡 Перевод: Ваше имя */}
                                    {t("form.nameLabel")}
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    disabled={isProcessing}
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                />
                            </div>

                            {/* Ввод телефона */}
                            <div>
                                <label htmlFor="phone" className="block text-lg font-medium text-white">
                                    {/* 💡 Перевод: Номер телефона */}
                                    {t("form.phoneLabel")}
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    disabled={isProcessing}
                                    pattern="[0-9]{7,15}"
                                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                />
                            </div>

                            {/* Чекбокс согласия */}
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="consent"
                                    name="consent"
                                    checked={formData.consent}
                                    onChange={handleChange}
                                    disabled={isProcessing}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="consent" className="ml-2 text-lg text-gray-200 cursor-pointer">
                                    {/* 💡 Перевод: Я согласен(на) с Политикой конфиденциальности. */}
                                    {t("form.consentLabel")}
                                </label>
                            </div>

                            {/* Кнопка отправки - СТИЛЬ ОСТАЛСЯ ВАШИМ */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={isProcessing || !formData.consent}
                                    // 💡 Оригинальный стиль сохранен
                                    className={`w-full py-2 px-4 bg-[${ACCENT_COLOR}] text-white font-medium rounded-lg shadow-lg hover:bg-opacity-90 transition disabled:opacity-50 flex items-center justify-center`}
                                >
                                    {/* 💡 Перевод: Отправка... / Оставить заявку */}
                                    {state.submitting 
                                        ? t("form.submitting") 
                                        : t("form.submitButton")
                                    }
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Question;