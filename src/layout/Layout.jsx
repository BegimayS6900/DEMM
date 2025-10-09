import React, { useState } from 'react'; 
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Question from '../components/Question/Question';
import CallbackModal from '../pages/CallbackModal/CallbackModal'; 

const Layout = () => {
    // Состояние для управления видимостью модального окна
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Состояние для отслеживания, была ли заявка успешной (для модалки)
    const [hasSucceeded, setHasSucceeded] = useState(false); 

    // Функция для открытия, теперь может принимать флаг успеха
    const handleOpenCallback = (succeeded = false) => {
        setHasSucceeded(succeeded); 
        setIsModalOpen(true);
    };

    const handleCloseCallback = () => {
        setIsModalOpen(false);
        setHasSucceeded(false); // Сброс успеха при закрытии
    };

    return (
        <div className="layout-wrapper">
            {/* Передаем функцию открытия в Header (и далее в MiddleBar) */}
            <Header onOpenCallback={handleOpenCallback} /> 
            
            <main>
                <Outlet />
            </main>
            
            {/* Передаем функцию открытия в Question, чтобы он мог открыть модалку успеха */}
            <Question onOpenCallback={handleOpenCallback} /> 
            <Footer />

            {/* Рендерим модальное окно */}
            <CallbackModal 
                isOpen={isModalOpen} 
                onClose={handleCloseCallback} 
                succeeded={hasSucceeded} // Передаем флаг успеха
            />
        </div>
    );
};

export default Layout;