import React, { useState, useContext, useEffect } from "react";
import { X } from "lucide-react";
import { OrderContext } from "../../context/OrderContext";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const PROFILE_DATA_STORAGE_KEY = "userProfileExtraData";

const OrderModal = ({ cartItems, onClose, onSuccess }) => {
  const { t } = useTranslation("translation");

  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const { addOrder } = useContext(OrderContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [profileReady, setProfileReady] = useState(false);
  const [extraData, setExtraData] = useState(null);

  useEffect(() => {
    if (user && user.id) {
      const saved = localStorage.getItem(`${PROFILE_DATA_STORAGE_KEY}_${user.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        setExtraData(parsed);
        if (parsed.phone && parsed.address) setProfileReady(true);
      }
    }
  }, [user]);

  useEffect(() => {
    if (profileReady && user && extraData && cartItems.length > 0) handleAutoOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileReady, user, extraData, cartItems]);

  const handleAutoOrder = async () => {
    setLoading(true);
    const total = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

    const formDataToSend = new FormData();
    formDataToSend.append("name", user?.name || formData.name);
    formDataToSend.append("phone", extraData?.phone || formData.phone);
    formDataToSend.append("address", extraData?.address || formData.address);
    formDataToSend.append(
      "items",
      cartItems.map((i) => `${i.name} (${i.quantity} шт.) - ${i.price} ₽`).join("\n")
    );
    formDataToSend.append("total", `${total} ₽`);
    formDataToSend.append("email", "no-reply@aqua.site");

    try {
      const res = await fetch("https://formspree.io/f/mjkaeebg", {
        method: "POST",
        body: formDataToSend,
      });
      if (!res.ok) {
        alert(t("modal.errorSend"));
        return;
      }

      addOrder({
        id: Date.now(),
        name: user?.name || formData.name,
        phone: extraData?.phone || formData.phone,
        address: extraData?.address || formData.address,
        items: cartItems,
        total,
        date: new Date().toLocaleString("ru-RU"),
      });

      onSuccess();
    } catch (err) {
      console.error("Ошибка при оформлении заказа:", err);
      alert(t("modal.errorNetwork"));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profileReady && (!formData.phone || !formData.address)) {
      alert(t("modal.errorProfile"));
      onClose();
      navigate("/profile");
      return;
    }
    handleAutoOrder();
  };

  // 📱 Адаптивный экран ожидания для profileReady
  if (profileReady) {
    return (
      <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-2 sm:px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg p-4 sm:p-6 md:p-8 text-center mx-auto">
          <p className="text-lg sm:text-xl font-semibold text-[#213F74] mb-2 sm:mb-4">
            {t("modal.autoOrderLoading")}
          </p>
          <p className="text-sm sm:text-base">{t("modal.autoOrderWait")}</p>
        </div>
      </div>
    );
  }

  // 📱 Адаптивная форма
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-2 sm:px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg p-4 sm:p-6 md:p-8 relative mx-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-400 hover:text-red-600"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#213F74] text-center">
          {t("modal.title")}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <input
            type="text"
            name="name"
            placeholder={t("modal.inputName")}
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-[#213F74] outline-none text-sm sm:text-base"
          />
          <input
            type="tel"
            name="phone"
            placeholder={t("modal.inputPhone")}
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-[#213F74] outline-none text-sm sm:text-base"
          />
          <textarea
            name="address"
            placeholder={t("modal.inputAddress")}
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 h-20 sm:h-24 resize-none focus:ring-2 focus:ring-[#213F74] outline-none text-sm sm:text-base"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 sm:py-3 bg-[#213F74] text-white font-bold rounded-lg shadow-md hover:bg-opacity-90 transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? t("modal.buttonSubmitting") : t("modal.buttonSubmit")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
