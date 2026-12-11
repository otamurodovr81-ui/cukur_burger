function ProductSkeleton() {
    return (
        <div className="group h-full flex flex-col bg-[#202020] rounded-2xl overflow-hidden animate-pulse">

            {/* Rasm joyi */}
            <div className="h-56 sm:h-60 w-full bg-[#303030]"></div>

            {/* Mahsulot ma'lumotlari */}
            <div className="px-2 py-2 md:p-5 flex flex-col flex-1 gap-4">

                {/* Mahsulot nomi */}
                <div className="w-3/4 h-5 bg-[#303030] rounded-lg"></div>

                {/* Tavsif */}
                <div className="w-full h-3 bg-[#303030] rounded-lg"></div>
                <div className="w-2/3 h-3 bg-[#303030] rounded-lg"></div>

                {/* Narxi */}
                <div className="w-1/3 h-5 bg-[#303030] rounded-lg mt-auto"></div>

            </div>

        </div>
    );
}

export default ProductSkeleton;