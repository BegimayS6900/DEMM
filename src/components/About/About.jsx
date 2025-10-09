import React from "react";
// Ensure the image path is correct in your project
import demm from "../../assets/img/demm.png";
import { useTranslation } from "react-i18next";

const About = () => {
    // Using the translation hook to get the t function
    const { t } = useTranslation("translation");
    
    // Placeholder text for translation
    const placeholderText = t('demmImagePlaceholder', 'DEMM Image');

    return (
        <div className="bg-white py-12 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Title for mobile */}
                <h1 className="text-4xl font-extrabold text-[#213F74] mb-8 lg:hidden text-center">
                    {t("about.title")}
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Image Block */}
                    <div className="order-2 lg:order-1 flex justify-center items-center">
                        <img
                            src={demm}
                            alt="DEMM Image"
                            className="max-w-full h-auto rounded-xl shadow-2xl transition-transform duration-500 hover:scale-[1.02] sm:max-w-[80%] md:max-w-[70%] lg:max-w-full"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://placehold.co/600x400/C6BCB2/213F74?text=${encodeURIComponent(placeholderText)}`;
                            }}
                        />
                    </div>

                    {/* Text Block */}
                    <div className="order-1 lg:order-2 space-y-6 lg:space-y-8">
                        {/* Title for desktop */}
                        <h2 className="hidden lg:block text-3xl font-extrabold text-gray-900">
                            {t("about.title")}
                        </h2>
                        
                        {/* First paragraph */}
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            {t("about.paragraph1")}
                        </p>

                        {/* Quote Block */}
                        <p className="text-lg font-semibold text-gray-700 italic border-l-4 border-[#C6BCB2] pl-4">
                            "{t("about.quote")}"
                        </p>

                        {/* Second paragraph */}
                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                            {t("about.paragraph2")}
                        </p>
                        
                        {/* Read More Button */}
                        <a
                            href="/about"
                            className="inline-flex items-center text-lg font-bold text-[#213F74] hover:text-[#002D79] transition-colors duration-150 group"
                        >
                            {t("about.readMore")}
                            <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
