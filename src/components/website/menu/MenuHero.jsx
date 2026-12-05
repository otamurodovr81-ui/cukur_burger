import { useLanguage } from "../../../context/LanguageContext";

function MenuHero() {

    const { t } = useLanguage();

    return (
        <section className="relative overflow-hidden bg-[#181818] rounded-3xl px-6 py-8 sm:px-10 sm:py-14">

            {/* Yorug'lik effekti */}
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#FFB800]/60 blur-[140px] rounded-full"></div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl">

                <h1 className="text-white text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                    {t.menuHeroTitle1} <span className="text-[#FFB800]">{t.menuHeroTitle2}</span>
                </h1>

                <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-lg leading-7">
                    {t.menuHeroDesc}
                </p>

            </div>

            {/* Burger rasmi */}
            <img
                src="/burger3.png"
                alt="Chukur Burger"
                className="hidden min-[900px]:block absolute right-10 bottom-0 w-[280px] lg:w-[350px] h-full object-contain object-bottom z-10"
            />

        </section>
    );
}

export default MenuHero;