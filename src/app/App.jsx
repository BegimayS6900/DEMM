import React from "react";
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { OrderProvider } from '../context/OrderContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import Layout from '../layout/Layout';
import HomePage from '../pages/HomePage/HomePage';
import ShopPage from '../pages/ShopPage/ShopPage';
import AboutUsPage from '../pages/AboutUsPage/AboutUsPage';
// import CallbackModal from '../pages/CallbackModal/CallbackModal'; <-- Этот импорт больше не нужен
import Smesiteli from '../pages/Smesitele/Smesiteli';
import DushevyeSistemy from '../pages/DushevyeSistemy/DushevyeSistemy';
import DushevyeStoiki from '../pages/DushevyeStoiki/DushevyeStoiki';
import Izlivi from '../pages/Izlivi/Izlivi';
import Aksessuary from '../pages/Aksessuary/Aksessuary';
import Aktsii from '../pages/Aktsii/Aktsii';
import LoginPage from '../pages/LoginPage/LoginPage';
import RegisterPage from '../pages/RegisterPage/RegisterPage';
import CartPage from '../components/CartPage/CartPage';
import Details from '../components/Details/Details';

// Общие
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import PersonalCabinet from '../pages/PersonalCabinet/PersonalCabinet';
import ProfilePage from '../pages/ProfilePage/ProfilePage';
import FavoritesPage from '../pages/FavoritesPage/FavoritesPage';


const App = () => {
    return (
        <AuthProvider>
              <OrderProvider>
            <CartProvider>
                <FavoritesProvider>
                    <Routes>
                        <Route path="/" element={<Layout />} >
                            <Route index element={<HomePage />} />
                            <Route path="/about" element={<AboutUsPage />} />
                            
                            {/* ЭТА СТРОКА УДАЛЕНА: <Route path="/oplata" element={<CallbackModal />} /> */}
                            
                            <Route path="/shop" element={<ShopPage />} />
                            <Route path="/smesiteli" element={<Smesiteli />} />
                            <Route path="/dushevye-sistemy" element={<DushevyeSistemy />} />
                            <Route path="/dushevye-stoiki" element={<DushevyeStoiki />} />
                            <Route path="/izlivi" element={<Izlivi />} />
                            <Route path="/aksessuary" element={<Aksessuary />} />
                            <Route path="/aktsii" element={<Aktsii />} />
                            <Route path="/item/:id" element={<Details />} />
                            <Route path="/cart" element={<CartPage />} />
                            <Route path="/favorites" element={<FavoritesPage />} />

                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />

                            {/* Защищенный маршрут для профиля */}
                            <Route
                                path="/profile"
                                element={
                                    <PersonalCabinet>
                                        <ProfilePage />
                                    </PersonalCabinet>
                                }
                            />
                            <Route path="*" element={<NotFoundPage />} />
                        </Route>
                    </Routes>
                </FavoritesProvider>
            </CartProvider>
            </OrderProvider>
        </AuthProvider>
    );
};

export default App;