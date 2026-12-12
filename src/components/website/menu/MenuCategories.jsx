import { Search } from "lucide-react";
import { categories } from "../../../data/catigory";
import { useLanguage } from "../../../context/LanguageContext";

function MenuCategories({
    onCategoryChange,
    activeCategory,
    searchValue,
    onSearchChange,
}) {
    

    const { t } = useLanguage();

    return (
        <div className="my-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">

            {/* Qidiruv input */}
            <div className="relative w-full lg:w-[280px] shrink-0">

                <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full bg-[#202020] border border-white/10 rounded-2xl py-3 pl-11 pr-4 text-white text-sm outline-none focus:border-[#FFB800] transition-all placeholder:text-gray-500"
                />

            </div>

            {/* Kategoriyalar */}
            <div className="w-full lg:flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex items-center gap-3 min-w-max">

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => onCategoryChange(category.slug)}
                            className={`px-6 py-2 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                                activeCategory === category.slug
                                    ? "bg-[#FFB800] text-black"
                                    : "bg-[#202020] text-gray-400 hover:text-white hover:bg-[#303030]"
                            }`}
                        >
                           {t[category.name]}
                        </button>
                    ))}

                </div>
            </div>

        </div>
    );
}

export default MenuCategories;