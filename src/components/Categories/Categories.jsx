import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom"; 

const categories = [
    { 
        id: 1, 
        title: "Smesiteli", 
        image: "https://dekormermer.com/wp-content/uploads/2024/01/dekormermer_kdzeregli_banyo-600x900.webp" ,
        route: "/smesiteli"
    },
    { 
        id: 2, 
        title: "DushevyeSistemy", 
        image: "https://cs14.pikabu.ru/post_img/big/2021/05/08/5/1620454726182853644.jpg", 
        route: "/dushevye-sistemy" 
    }, 
    { 
        id: 3, 
        title: "DushevyeStoiki", 
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/3b5a1d103693329.5f525ce902278.jpg", 
        route: "/dushevye-stoiki" 
    }, 
    { 
        id: 4, 
        title: "Izlivi", 
        image: "https://perfexim.pl/wp-content/uploads/2020/06/AdobeStock_215432512_modyfikacja2.jpeg", 
        route: "/izlivi" 
    }, 
    { 
        id: 5, 
        title: "Aksessuary", 
        image: "https://i.pinimg.com/originals/f7/47/dc/f747dc6e76d33c7329b28e112d30773e.jpg", 
        route: "/aksessuary" 
    }, 
];


const CategoryCard = ({ cat, className, t }) => {
    
    const translatedTitle = t(cat.title);
    
    const noPhotoText = t('NoPhotoTextKey', 'Нет фото'); 

    return (
        <Link 
            to={cat.route}
            className={`relative rounded-xl overflow-hidden group block ${className} transition duration-300 hover:shadow-2xl`}
            aria-label={t('goToSection', { section: translatedTitle })} 
        >
            <img
                src={cat.image}
                alt={translatedTitle}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x400/D3D6DF/213F74?text=${encodeURIComponent(noPhotoText)}`; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className=" absolute bottom-4 left-4 sm:bottom-8 sm:left-10 right-4 flex items-center justify-between text-white">

                <span className="text-xl sm:text-2xl font-medium">{translatedTitle}</span>
                
                <div 
                    className="w-10 h-10 sm:w-[40px] sm:h-[40px] flex items-center justify-center bg-white/20 rounded-full group-hover:bg-[#C6BCB2] transition duration-300 flex-shrink-0"
                >
                    <svg className="w-6 h-6 text-[#C6BCB2] dark:text-white group-hover:text-white transition" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
                    </svg>
                </div>
            </div>
        </Link>
    );
};

const Categories = () => {
    const { t } = useTranslation("translation"); 

    return (
        <div className="max-w-7xl mx-auto mt-[80px] px-4 py-10"> 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
                
                <CategoryCard 
                    cat={categories[0]} 
                    t={t} 
                    className="col-span-12 md:col-span-1 lg:col-span-3 lg:h-[310px] aspect-[4/3] lg:aspect-auto" 
                /> 
                
                <CategoryCard 
                    cat={categories[1]} 
                    t={t} 
                    className="col-span-12 md:col-span-1 lg:col-span-5 lg:h-[310px] aspect-[4/3] lg:aspect-auto" 
                />
                
                <CategoryCard 
                    cat={categories[2]} 
                    t={t}
                    className="col-span-12 md:col-span-2 lg:col-span-4 lg:row-span-2 lg:h-[644px] aspect-square md:aspect-[3/2] lg:aspect-auto" 
                />
                <CategoryCard 
                    cat={categories[3]} 
                    t={t}
                    className="col-span-12 md:col-span-1 lg:col-span-5 lg:h-[310px] aspect-[4/3] lg:aspect-auto" 
                />
                <CategoryCard 
                    cat={categories[4]} 
                    t={t}
                    className="col-span-12 md:col-span-1 lg:col-span-3 lg:h-[310px] aspect-[4/3] lg:aspect-auto" 
                />
            </div>
        </div>
    );
};

export default Categories;