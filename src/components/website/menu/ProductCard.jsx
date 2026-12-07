
function ProductCard({ product }) {
    return (
        <div className="group h-full flex flex-col bg-[#202020] border-2 border-[#FFB800]/60 rounded-2xl overflow-hidden  transition-all duration-300">

            {/* Mahsulot rasmi */}
            <div className="relative h-52 sm:h-56 bg-[#181818] overflow-hidden">

                <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

            </div>

            {/* Mahsulot ma'lumotlari */}
            <div className="p-5 flex flex-col flex-1">

                <h3 className="text-white text-xl font-bold line-clamp-1">
                    {product.name}
                </h3>

                <p className="text-gray-400 text-sm mt-2 line-clamp-2 min-h-10">
                    {product.description}
                </p>

                <div className="mt-auto pt-4">
                    <p className="text-[#FFB800] font-bold text-lg">
                        {product.price.toLocaleString("uz-UZ")} so'm
                    </p>
                </div>

            </div>
        </div>
    );
}

export default ProductCard;
