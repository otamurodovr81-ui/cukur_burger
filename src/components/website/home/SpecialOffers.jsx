
import { useEffect, useState } from "react";
import { ArrowRight, Clock, Percent } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";


function SpecialOffers() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [offers, setOffers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const { t } = useLanguage(); 

    // Backenddan chegirmalarni olish
    useEffect(() => {
        const getOffers = async () => {
            try {
                const response = await fetch(
                    "https://cukur-burger-beckent-3.onrender.com/api/discounts"
                );

                if (!response.ok) {
                    throw new Error("Chegirmalarni olishda xatolik!");
                }

                const data = await response.json();

                setOffers(data);

            } catch (error) {
                console.log("Xatolik:", error);
            } finally {
                setIsLoading(false);
            }
        };

        getOffers();
    }, []);

    // Avtomatik slider
    useEffect(() => {
        if (offers.length <= 1) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % offers.length);
        }, 3500);

        return () => clearInterval(interval);
    }, [offers.length]);

    const offer = offers[activeIndex];

    return (
        <section className="py-20">
            <div className="max-w-[1100px] mx-auto px-5">

                {/* Sarlavha */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 animate-fade-in">

                    <div>
                        <p className="text-[#FFB800] font-semibold mb-3">
                            {t.offersLabel}
                        </p>

                        <h2 className="text-2xl md:text-4xl font-extrabold">
                            {t.offersTitle1}{" "}
                            <span className="text-[#FFB800]">
                                {t.offersTitle2}
                            </span>
                        </h2>

                        <p className="text-gray-400 mt-3">
                            {t.offersSubtitle}
                        </p>
                    </div>

                    <Link
                        to="/menu"
                        className="flex items-center justify-center gap-2 text-black px-4 py-3 bg-[#FFB800] rounded-2xl font-extrabold hover:bg-[#e5a600] transition"
                    >
                        {t.allDishesBtn}
                        <ArrowRight size={20} />
                    </Link>

                </div>

                {/* Chegirmalar mavjud bo'lsa */}
                {isLoading ? (
                    <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl min-h-[350px] flex items-center justify-center">
                        <h2 className="text-gray-400 text-lg">
                            Chegirmalar yuklanmoqda...
                        </h2>
                    </div>
                ) : offers.length > 0 ? (
                    <>
                        {/* Slider card */}
                        <div
                            key={offer._id}
                            className="grid grid-cols-1 sm:grid-cols-2 bg-[#1A1A1A] border border-white/10 rounded-2xl overflow-hidden "
                        >

                            {/* Rasm */}
                            <div className="relative h-64 sm:h-[350px] bg-[#222222] p-6 overflow-hidden">

                                <span className="absolute top-3 left-2 z-10 bg-[#FFB800] text-black px-4 py-2 rounded-lg font-extrabold">
                                    -{offer.discount}%
                                </span>

                                <div className="w-full h-full rounded-xl overflow-hidden">
                                    <img
                                        src={offer.image}
                                        alt={offer.name}
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </div>

                            </div>

                            {/* Ma'lumot */}
                            <div className="p-6 sm:p-10 flex flex-col justify-center">

                                <p className="text-[#FFB800] font-semibold text-sm">
                                    {t.offerBadge}
                                </p>

                                <h3 className="text-2xl sm:text-3xl font-extrabold mt-3">
                                    {offer.name}
                                </h3>

                                <p className="text-gray-400 mt-4">
                                    {offer.description}
                                </p>

                                {/* Narxlar */}
                                <div className="mt-6">

                                    <p className="text-gray-500 line-through text-sm">
                                        {Number(offer.price).toLocaleString("uz-UZ")} so'm
                                    </p>

                                    <p className="text-[#FFB800] text-3xl font-extrabold mt-1">
                                        <p className="text-[#FFB800] text-3xl font-extrabold mt-1">
                                            {Number(offer.discountPrice).toLocaleString("uz-UZ")} so'm
                                        </p>
                                    </p>

                                </div>

                                <div className="flex items-center gap-2 text-gray-500 text-sm mt-5">
                                    <Clock size={17} />
                                    Maxsus taklif
                                </div>

                            </div>

                        </div>

                        {/* Slider nuqtalari */}
                        {offers.length > 1 && (
                            <div className="flex justify-center gap-2 mt-6">

                                {offers.map((item, index) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveIndex(index)}
                                        aria-label={`${item.name} aksiyasi`}
                                        className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index
                                            ? "w-8 bg-[#FFB800]"
                                            : "w-2 bg-gray-600 hover:bg-gray-400"
                                            }`}
                                    />
                                ))}

                            </div>
                        )}
                    </>
                ) : (

                    /* Chegirmalar mavjud bo'lmasa */
                    <div className="min-h-[300px] flex flex-col items-center justify-center text-center bg-[#1A1A1A] border border-white/10 rounded-2xl px-5 py-10">

                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#FFB800]/10 text-[#FFB800] mb-5">
                            <Percent size={32} />
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                            Hozircha chegirmalar mavjud emas
                        </h3>

                        <p className="text-gray-400 mt-3 max-w-md leading-relaxed">
                            Tez orada siz uchun yangi chegirmalar va maxsus takliflar e'lon qilinadi.
                            Bizni kuzatib boring!
                        </p>

                    </div>

                )}

            </div>
        </section>
    );
}

export default SpecialOffers;
