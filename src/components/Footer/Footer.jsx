import React from "react";
import { useTranslation } from "react-i18next";
import logo from "../../../public/logo.svg"
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
    const { t } = useTranslation("translation");
    

    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-y-8 gap-x-6 md:gap-x-8">

                    <div className="flex flex-col items-start space-y-4">
                        <img src={logo} alt="" />
                        <a
                            href="https://wa.me/996703427992"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-5 py-3 text-sm sm:text-base bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition shadow-md"
                        >
                            <FaWhatsapp  className="mr-2 w-5 h-5 sm:w-6 sm:h-6" /> 
                            {t("footer.whatsappButton")}
                        </a>
                    </div>
                    <div className="grid grid-cols-2 md:col-span-2 gap-4 md:gap-8"> 
                        <div>
                            <h3 className="font-semibold text-lg text-[#213F74] mb-3 border-b border-gray-100 pb-1">
                                {t("footer.catalogTitle")}
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li><a href="/smesiteli" className="hover:text-[#002D79] transition text-sm">{t("Smesiteli")}</a></li>
                                <li><a href="/dushevye-sistemy" className="hover:text-[#002D79] transition text-sm">{t("DushevyeSistemy")}</a></li>
                                <li><a href="/dushevye-stoiki" className="hover:text-[#002D79] transition text-sm">{t("DushevyeStoiki")}</a></li>
                                <li><a href="/izlivi" className="hover:text-[#002D79] transition text-sm">{t("Izlivi")}</a></li>
                                <li><a href="/aksessuary" className="hover:text-[#002D79] transition text-sm">{t("Aksessuary")}</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg text-[#213F74] mb-3 border-b border-gray-100 pb-1">
                                {t("footer.forClientTitle")}
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li><a href="#" className="hover:text-[#002D79] transition text-sm">{t("Aktsii")}</a></li>
                                <li><a href="/about" className="hover:text-[#002D79] transition text-sm">{t("about.title")}</a></li>
                                <li><a href="/oplata" className="hover:text-[#002D79] transition text-sm">{t("footer.delivery")}</a></li>
                                <li><a href="/shop" className="hover:text-[#002D79] transition text-sm">{t("ShopPage")}</a></li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <a href="tel:+996703427992" className="block font-semibold text-xl sm:text-lg text-[#213F74]">
                            +996 703 42 79 92
                        </a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-gray-200 px-4 py-3 sm:py-4 text-center text-xs sm:text-sm text-gray-500">
                <p> '© DEMM RUBINETTERIA 2025'</p>
            </div>
        </footer>
    );
};

export default Footer;