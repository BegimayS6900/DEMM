import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
// useForm и логика формы УДАЛЕНЫ

const CallbackModal = ({ isOpen, onClose, succeeded = false }) => {
  const { t } = useTranslation('translation');

  // Логика автоматического закрытия после успеха
  useEffect(() => {
    if (succeeded) {
      // Закрываем модалку через 3 секунды
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [succeeded, onClose]);

  if (!isOpen) return null;

  // Отображение сообщения об успехе
  if (succeeded) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
        <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 text-center relative">
          <h2 className="text-xl font-semibold text-green-600 mb-4">
            {t('form.callbackSuccessTitle')}
          </h2>
          <p className="text-gray-600">
            {t('form.callbackSuccessText')}
          </p>
        </div>
      </div>
    );
  }

  // Заглушка для случая isOpen=true, но succeeded=false
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {t('modal.callbackDefaultTitle')}
        </h2>
        <p className="text-gray-600 text-sm mb-6">
          {t('modal.callbackDefaultText')}
        </p>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl"
          aria-label={t('modal.close')}
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default CallbackModal;