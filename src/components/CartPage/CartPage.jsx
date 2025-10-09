import React, { useContext, useState } from "react";
import OrderModal from "./OrderModal";
import { ShoppingCart, X, TrendingUp, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { useTranslation } from "react-i18next";

const PRIMARY_COLOR = "#213F74";
const ACCENT_COLOR = "#C6BCB2";

const CartPage = () => {
  const { t } = useTranslation("translation");
  const { cartItems, updateItemQuantity, removeFromCart, clearCart } =
    useContext(CartContext);

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  return (
    <div className="container mx-auto p-4 md:p-6 max-w-7xl">
      <h1
        className={`text-3xl md:text-4xl font-extrabold text-[${PRIMARY_COLOR}] mb-6 md:mb-8 border-b-4 border-[${ACCENT_COLOR}] pb-3 inline-block`}
      >
        {t("cart.title")}
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center p-10 sm:p-16 bg-white border-2 border-dashed border-gray-300 rounded-xl shadow-md md:shadow-lg">
          <ShoppingCart size={64} className="text-gray-400 mx-auto mb-6" />
          <p className="text-xl sm:text-2xl text-gray-700 font-semibold mb-4">
            {t("cart.emptyTitle")}
          </p>
          <Link
            to="/smesiteli"
            className={`mt-4 inline-block bg-[${PRIMARY_COLOR}] text-white font-bold py-3 px-8 rounded-full shadow-md transition duration-300 hover:bg-opacity-90`}
          >
            {t("cart.emptyCta")}
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 md:gap-10">
          {/* Левая часть (товары) */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                updateQuantity={updateItemQuantity}
                remove={removeFromCart}
              />
            ))}
          </div>

          {/* Правая часть (итог) */}
          <CartSummary
            cartItems={cartItems}
            clearCart={clearCart}
            openModal={() => setIsOrderModalOpen(true)}
          />
        </div>
      )}

      {/* модалка */}
      {isOrderModalOpen && (
        <OrderModal
          cartItems={cartItems}
          onClose={() => setIsOrderModalOpen(false)}
          onSuccess={() => {
            setIsOrderModalOpen(false);
            setSuccess(true);
            clearCart();
            setTimeout(() => setSuccess(false), 4000);
          }}
        />
      )}

      {/* уведомление */}
      {success && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-green-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg shadow-lg flex items-center gap-2 animate-fade-in">
          <CheckCircle size={22} />
          <span className="text-sm sm:text-base">
            {t("cart.successNotification")}
          </span>
        </div>
      )}
    </div>
  );
};

// ====================================================================
// CartItem Component
// ====================================================================

const CartItem = ({ item, updateQuantity, remove }) => {
  const { t } = useTranslation("translation");
  const totalPrice = item.price * item.quantity;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 md:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 md:gap-6">
      {/* Левая часть — картинка + информация */}
      <div className="flex items-start gap-4 flex-1">
        <Link
          to={`/item/${item.id}`}
          className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24"
        >
          <img
            src={
              Array.isArray(item.image)
                ? item.image[0]
                : item.image || "https://via.placeholder.com/100x100?text=Aqua"
            }
            alt={item.name}
            className="w-full h-full object-cover rounded-lg border border-gray-200"
          />
        </Link>

        <div className="flex flex-col justify-center">
          <p className="font-bold text-base sm:text-lg text-gray-900 mb-1">
            {item.name}
          </p>
          <p className="text-xs sm:text-sm text-gray-500">
            {t("cart.itemArtikul")} {item.artikul}
          </p>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {t("cart.itemPricePerUnit")}{" "}
            {item.price.toLocaleString("ru-RU")} ₽
          </p>
        </div>
      </div>

      {/* Правая часть — количество и итог */}
      <div className="flex items-center justify-between sm:justify-end flex-wrap gap-3 sm:gap-6 w-full sm:w-auto">
        {/* Количество */}
        <div className="flex border border-gray-300 rounded-md overflow-hidden">
          <button
            onClick={() =>
              updateQuantity(item.id, item.quantity - 1 > 0 ? item.quantity - 1 : 1)
            }
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-lg transition"
          >
            −
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, parseInt(e.target.value) || 1)
            }
            className="w-10 h-8 text-center font-semibold text-gray-800 focus:outline-none"
          />
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-lg transition"
          >
            +
          </button>
        </div>

        {/* Цена и крестик */}
        <div className="flex items-center gap-2">
          <p
            className={`font-extrabold text-base sm:text-lg text-[${PRIMARY_COLOR}]`}
          >
            {totalPrice.toLocaleString("ru-RU")} ₽
          </p>
          <button
            onClick={() => remove(item.id)}
            className="text-gray-400 hover:text-red-600 transition p-1 rounded-full hover:bg-red-50"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};



// ====================================================================
// CartSummary Component
// ====================================================================

const CartSummary = ({ cartItems, clearCart, openModal }) => {
  const { t } = useTranslation("translation");

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 1000 ? 0 : 250;
  const total = subtotal + shipping;

  return (
    <div
      className={`lg:col-span-1 bg-white p-5 md:p-6 rounded-xl shadow-xl border-t-4 border-[${PRIMARY_COLOR}] sticky top-8 h-fit`}
    >
      <h2 className="text-xl md:text-2xl font-extrabold mb-4 md:mb-5 text-[#333] border-b pb-3 text-center md:text-left">
        {t("summary.title")}
      </h2>

      <div className="space-y-3 pb-4 text-gray-700 text-sm md:text-base">
        <div className="flex justify-between">
          <span>{t("summary.items")} ({cartItems.length} шт.):</span>
          <span className="font-semibold text-gray-900">
            {subtotal.toLocaleString("ru-RU")} ₽
          </span>
        </div>

        <div className="flex justify-between">
          <span>{t("summary.shipping")}</span>
          <span
            className={`${shipping === 0 ? "text-green-600" : "text-gray-900"} font-semibold`}
          >
            {shipping === 0
              ? t("summary.shippingFree")
              : `${shipping.toLocaleString("ru-RU")} ₽`}
          </span>
        </div>

        {shipping !== 0 && (
          <div className="text-xs md:text-sm text-red-500 font-medium pt-1 flex items-center">
            <TrendingUp size={16} className="mr-2" />
            {t("summary.shippingWarning")}{" "}
            {(1000 - subtotal).toLocaleString("ru-RU")}{" "}
            {t("summary.shippingWarningEnd")}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-4 pt-4 border-t-2 border-dashed border-gray-200 text-xl md:text-2xl font-extrabold">
        <span>{t("summary.total")}</span>
        <span className={`text-[${PRIMARY_COLOR}]`}>
          {total.toLocaleString("ru-RU")} ₽
        </span>
      </div>

      <button
        onClick={openModal}
        className={`w-full mt-5 py-3 bg-[${PRIMARY_COLOR}] text-white text-base md:text-lg font-bold rounded-xl shadow-lg hover:bg-opacity-90 transition duration-200 transform hover:scale-[1.01]`}
      >
        {t("summary.orderCta")}
      </button>

      <button
        onClick={clearCart}
        className={`w-full mt-3 py-2.5 bg-[${ACCENT_COLOR}] text-[${PRIMARY_COLOR}] font-semibold rounded-xl hover:bg-opacity-80 transition`}
      >
        {t("summary.clearCta")}
      </button>
    </div>
  );
};

export default CartPage;
