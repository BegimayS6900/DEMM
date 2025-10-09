import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import banner1 from "../../assets/img/banner1.png";
import banner2 from "../../assets/img/banner2.png";
import banner3 from "../../assets/img/banner3.png";
import banner4 from "../../assets/img/banner4.png";
import banner5 from "../../assets/img/banner5.png";
import banner6 from "../../assets/img/banner6.png";

import { useTranslation, Trans } from "react-i18next";

const Banner = () => {
    const { t } = useTranslation("translation");
    const slides = [banner1, banner2, banner3, banner4, banner5, banner6];

    return (
        <div className="font-sans relative h-[450px] md:h-[550px] lg:h-[700px]">
            <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop={true}
                className="h-full w-full z-0"
            >
                {slides.map((img, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="h-full bg-cover bg-center"
                            style={{
                                backgroundImage: `linear-gradient(198.79deg, rgba(44, 53, 70, 0.1) 14.09%, rgba(31, 44, 73, 0.8) 89.55%), url(${img})`,
                            }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/*
                ✅ АДАПТАЦИЯ: Удален класс 'container-md', 
                используется стандартный контейнер для выравнивания контента
                с хедером и остальными секциями (предполагая max-w-7xl используется
                на всем сайте для центрирования большого контента).
            */}
            <div className="absolute inset-0 bg-black/20 flex items-end pb-8 sm:pb-12 lg:pb-[60px] z-10">
                <div className="max-w-7xl mx-auto px-4 text-white w-full"> 
                    <h1 className="text-3xl md:text-5xl lg:text-[56px] font-bold leading-tight mb-3 lg:mb-4">
                        <Trans i18nKey="Banner">
                            <br className="hidden md:block" />
                        </Trans>
                    </h1>

                    <p className="max-w-md text-sm sm:text-lg mb-6">
                        {t("BannerSubtitle")}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Banner;