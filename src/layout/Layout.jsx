import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Question from '../components/Question/Question';
import CallbackModal from '../pages/CallbackModal/CallbackModal';

const Layout = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [hasSucceeded, setHasSucceeded] = useState(false);


    const handleOpenCallback = (succeeded = false) => {
        setHasSucceeded(succeeded);
        setIsModalOpen(true);
    };

    const handleCloseCallback = () => {
        setIsModalOpen(false);
        setHasSucceeded(false);
    };

    return (
        <div className="layout-wrapper">

            <Header onOpenCallback={handleOpenCallback} />

            <main>
                <Outlet />
            </main>


            <Question onOpenCallback={handleOpenCallback} />
            <Footer />

            <CallbackModal
                isOpen={isModalOpen}
                onClose={handleCloseCallback}
                succeeded={hasSucceeded} 
            />
        </div>
    );
};

export default Layout;