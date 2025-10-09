import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Menu } from "lucide-react";
import { CartContext } from "../../context/CartContext";
import { FavoritesContext } from "../../context/FavoritesContext";
import { useTranslation } from "react-i18next";
import MobileMenu from "./MobileMenu";

const NavBar = () => {
  const { t } = useTranslation("translation");
  const { cartItems } = useContext(CartContext);
  const { favoritesItems } = useContext(FavoritesContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const totalCartItems = cartItems.length;
  const totalFavoritesItems = favoritesItems.length;

  return (
    <>
      <header className="shadow-md sticky top-0 z-40">
        <div className="bg-[#213F74] text-white">
          <nav className="container mx-auto flex justify-between items-center px-4 py-2 max-w-7xl">
            {/* --------- LEFT (Desktop menu) --------- */}
            <div className="hidden md:flex items-center space-x-6 text-base font-medium">
              <Link
                to="/aktsii"
                className="font-bold text-[#C6BCB2] px-6 py-3 transition-all duration-200 hover:opacity-80"
              >
                {t("Aktsii")}
              </Link>
              <Link to="/smesiteli" className="py-4 px-2 hover:text-[#C6BCB2]">
                {t("Smesiteli")}
              </Link>
              <Link to="/dushevye-sistemy" className="py-4 px-2 hover:text-[#C6BCB2]">
                {t("DushevyeSistemy")}
              </Link>
              <Link to="/dushevye-stoiki" className="py-4 px-2 hover:text-[#C6BCB2]">
                {t("DushevyeStoiki")}
              </Link>
              <Link to="/izlivi" className="py-4 px-2 hover:text-[#C6BCB2]">
                {t("Izlivi")}
              </Link>
              <Link to="/aksessuary" className="py-4 px-2 hover:text-[#C6BCB2]">
                {t("Aksessuary")}
              </Link>
            </div>

            {/* --------- RIGHT (icons + burger) --------- */}
            <div className="flex items-center gap-4 md:gap-6 ml-auto">
              {/* ❤️ избранное */}
              <Link to="/favorites" className="relative p-2 hover:text-red-400">
                <Heart size={24} />
                {totalFavoritesItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center ring-2 ring-[#213F74]">
                    {totalFavoritesItems}
                  </span>
                )}
              </Link>

              {/* 🛒 корзина */}
              <Link to="/cart" className="relative p-2 hover:text-[#C6BCB2]">
                <ShoppingCart size={24} />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C6BCB2] text-[#213F74] text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center ring-2 ring-[#213F74]">
                    {totalCartItems}
                  </span>
                )}
              </Link>

              {/* 🍔 бургер (только на мобилке) */}
              <button
                onClick={() => setMenuOpen(true)}
                className="md:hidden p-2 text-white"
              >
                <Menu size={28} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* --------- Mobile Menu (открывается после иконок) --------- */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default NavBar;
