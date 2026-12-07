import { FaHamburger } from "react-icons/fa";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";
import { useLanguage } from "../../../context/LanguageContext";

function ProductGrid({ products, loading }) {

    const { t } = useLanguage();

     // Loading holati
    if (loading) {
        return (
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, index) => (
                    <ProductSkeleton key={index} />
                ))}
            </div>
        );
    }

      if (products.length === 0) {
        return (
            <div className="w-full py-30 flex flex-col items-center justify-center text-center">

                <div className="w-16 h-16 rounded-full bg-[#202020] flex items-center justify-center mb-5">
                    <span className="text-3xl"> < FaHamburger size={22} className="text-[#FFB800]"/></span>
                </div>

                <h2 className="text-white text-xl sm:text-2xl font-bold">
                   {t.emptyTitle}
                </h2>

                <p className="text-gray-500 text-sm mt-3 max-w-sm">
                   {t.emptyDesc}
                </p>

            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                />
            ))}

        </div>
    );
}

export default ProductGrid;