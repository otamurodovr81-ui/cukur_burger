
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";

function PopularProducts() {
    const { t } = useLanguage();

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Ma'lumotlarni olish
    const getProducts = async () => {
        try {
            const response = await fetch(
                "https://cukur-burger-beckent-3.onrender.com/api/popular-foods"
            );

            if (!response.ok) {
                throw new Error("Ma'lumotlarni olishda xatolik!");
            }

            const data = await response.json();

            setProducts(data.slice(0, 3));

        } catch (error) {
            console.log("Xatolik:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <section className="py-20">
            <div className="max-w-[1100px] mx-auto px-5">

                {/* Sarlavha */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-[#FFB800] font-semibold mb-3">
                            {t.popularLabel}
                        </p>

                        <h2 className="text-3xl md:text-4xl font-extrabold">
                            {t.popularTitle1}{" "}
                            <span className="text-[#FFB800]">
                                {t.popularTitle2}
                            </span>
                        </h2>
                    </div>

                    <Link
                        to="/menu"
                        className="flex items-center justify-center gap-2 text-black px-4 py-3 bg-[#FFB800] rounded-2xl font-extrabold hover:bg-[#e5a600] transition"
                    >
                        {t.allDishesBtn}
                        <ArrowRight size={20} />
                    </Link>
                </div>

                {/* Loading */}
                {isLoading ? (
                    <div className="text-center py-16 text-gray-400">
                        Yuklanmoqda...
                    </div>
                ) : products.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((product) => (
                            <div
                                key={product._id}
                                className="bg-[#1A1A1A] border-2 border-[#FFB800]/40 rounded-2xl overflow-hidden hover:border-[#FFB800]/50 hover:-translate-y-2 transition duration-300"
                            >
                                {/* Rasm */}
                                <div className="h-60 bg-[#222222] overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover hover:scale-110 transition duration-300"
                                    />
                                </div>

                                {/* Ma'lumotlar */}
                                <div className="p-5">
                                    <h3 className="text-xl font-bold">
                                        {product.name}
                                    </h3>

                                    <p className="text-gray-400 text-sm mt-2 min-h-10">
                                        {product.description}
                                    </p>

                                    <div className="flex items-center mt-4 justify-between">
                                        <p className=" text-[#FFB800] text-xl font-bold ">
                                        {Number(product.price).toLocaleString("uz-UZ")} so'm
                                        </p>
                                        
                                        <div className="flex items-center text-[#FFB800] gap-1">
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                ) : (
                    <div className="text-center py-16 text-gray-400">
                        Hozircha mashhur taomlar mavjud emas.
                    </div>
                )}

            </div>
        </section>
    );
}

export default PopularProducts;
