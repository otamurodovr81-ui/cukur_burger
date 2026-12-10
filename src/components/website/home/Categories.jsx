
import { Beef, Sandwich, Pizza, CupSoda,  } from "lucide-react";
import { FaHamburger, FaHotdog } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { GiTacos } from "react-icons/gi";
import { LuSandwich } from "react-icons/lu";
import { useLanguage } from "../../../context/LanguageContext";
import { Link } from "react-router-dom";


const categories = [
    {
        id: 1,
        title: "catBurgersTitle",
        description: "catBurgersDesc",
        icon: FaHamburger,
    },
    {
        id: 2,
        title: "catLavashTitle",
        description: "catLavashDesc",
        icon: GiTacos,
    },
    {
        id: 3,
        title: "catPizzaTitle",
        description: "catPizzaDesc",
        icon: Pizza,
    },
    {
        id: 4,
        title: "catHotdogTitle",
        description: "catHotdogDesc",
        icon: FaHotdog,
    },
];

function Categories() {

    const { t } = useLanguage();

    return (
        <section className="relative z-10 py-20">
            <div className="max-w-[1100px] mx-auto px-5">

                <div className="text-center mb-12">
                    <p className="text-[#FFB800] font-semibold mb-3">
                        {t.categoriesLabel}
                    </p>

                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        {t.categoriesTitle1} <span className="text-[#FFB800]">{t.categoriesTitle2}</span>
                    </h2>

                    <p className="text-gray-400 mt-4">
                        {t.categoriesSubtitle}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                to="/menu"
                                key={category.id}
                                className="group block bg-[#FFB800] rounded-xl p-6 text-center hover:-translate-y-2 transition duration-300"
                            >
                                <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl text-black transition">
                                    <Icon size={30} />
                                </div>

                                <h3 className="text-xl text-black font-bold mt-5">
                                    {t[category.title]}
                                </h3>

                                <p className="text-sm text-gray-800 mt-2">
                                    {t[category.description]}
                                </p>
                            </Link>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default Categories;
