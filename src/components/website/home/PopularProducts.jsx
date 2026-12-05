
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

const products = [
    {
        id: 1,
        name: "Classic Burger",
        description: "Mol go'shti, pishloq, pomidor va maxsus sous",
        price: "35 000",
        image: "https://i.ytimg.com/vi/n5WWPHwEP34/maxresdefault.jpg",
    },
    {
        id: 2,
        name: "Cheese Burger",
        description: "Ikki qavatli pishloq va shirali go'sht",
        price: "42 000",
        image: "https://static.wikia.nocookie.net/7978b89c-cdef-4159-929e-217dc61ca203/scale-to-width/370",
    },
    {
        id: 3,
        name: "Chicken Lavash",
        description: "Tovuq go'shti, sabzavotlar va maxsus sous",
        price: "30 000",
        image: "https://imageproxy.wolt.com/menu/menu-images/shared/e3a2ec5a-794b-11ee-93a3-fe6ab45d5259_et_lavash.jpg",
    },
];

function PopularProducts() {


    const { t } = useLanguage();

    return (
        <section className="py-20">
            <div className="max-w-[1100px] mx-auto px-5">

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-[#FFB800] font-semibold mb-3">
                            {t.popularLabel}
                        </p>

                        <h2 className="text-3xl md:text-4xl font-extrabold">
                            {t.popularTitle1} <span className="text-[#FFB800]">{t.popularTitle2}</span>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="  bg-[#1A1A1A] border-2 border-[#FFB800]/40 rounded-2xl overflow-hidden hover:border-[#FFB800]/50 hover:-translate-y-2 transition duration-300"
                        >
                            <div className="h-60 bg-[#222222] overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover hover:scale-110 transition duration-300"
                                />
                            </div>

                            <div className="p-5">
                                <h3 className="text-xl font-bold">
                                    {product.name}
                                </h3>

                                <p className="text-gray-400 text-sm mt-2 min-h-10">
                                    {product.description}
                                </p>

                                <p className="text-[#FFB800] text-xl font-bold mt-4">
                                    {product.price} so'm
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default PopularProducts;
