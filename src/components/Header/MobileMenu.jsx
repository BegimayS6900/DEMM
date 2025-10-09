import React from "react";
import { Link } from "react-router-dom";
import { X, ShoppingCart, Heart, Phone, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const MobileMenu = ({ open, onClose }) => {
    const { t } = useTranslation("translation");

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black z-40"
                        onClick={onClose}
                    />
                    {/* Menu */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed top-0 right-0 w-3/4 sm:w-2/3 h-full bg-white z-50 shadow-lg flex flex-col"
                    >
                        <div className="flex justify-between items-center p-4 border-b">
                            <h2 className="text-xl font-bold text-[#213F74]">DEMM</h2>
                            <button onClick={onClose} className="text-[#213F74]">
                                <X size={28} />
                            </button>
                        </div>

                        <nav className="flex flex-col px-6 py-4 space-y-4 text-[#213F74] font-medium overflow-y-auto">
                            <Link to="/smesiteli" onClick={onClose}>{t("Smesiteli")}</Link>
                            <Link to="/dushevye-sistemy" onClick={onClose}>{t("DushevyeSistemy")}</Link>
                            <Link to="/dushevye-stoiki" onClick={onClose}>{t("DushevyeStoiki")}</Link>
                            <Link to="/izlivi" onClick={onClose}>{t("Izlivi")}</Link>
                            <Link to="/aksessuary" onClick={onClose}>{t("Aksessuary")}</Link>
                            <hr />
                            <Link to="/aktsii" onClick={onClose}>{t("Aktsii")}</Link>
                            <Link to="/about" onClick={onClose}>{t("AboutUsPage")}</Link>
                            <Link to="/shop" onClick={onClose}>{t("ShopPage")}</Link>
                            <Link to="/contact" onClick={onClose}>{t("Contacts")}</Link>
                            <hr />
                            <div className="flex items-center space-x-3 mt-4">
                                <ShoppingCart size={22} />
                                <Link to="/cart" onClick={onClose}>{t("CartPage")}</Link>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Heart size={22} />
                                <Link to="/favorites" onClick={onClose}>{t("FavoritesPage")}</Link>
                            </div>
                            <div className="flex items-center space-x-3">
                                <User size={22} />
                                <Link to="/profile" onClick={onClose}>{t("ProfilePage")}</Link>
                            </div>
                        </nav>

                        <div className="mt-auto p-4 border-t">
                            <a href="tel:+79999999999" className="flex items-center gap-2 text-[#213F74] font-semibold">
                                <Phone size={20} /> +7 999 999-99-99
                            </a>
                            <a
                                href="https://wa.me/79999999999"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 block bg-[#213F74] text-white text-center py-2 rounded-lg hover:bg-[#002D79] transition"
                            >
                                Написать в WhatsApp
                            </a>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default MobileMenu;
