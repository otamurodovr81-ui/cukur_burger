
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

function Hero() {

    const { t } = useLanguage();

    return (
        <section className="relative min-h-[600px] flex items-center overflow-x-clip overflow-y-visible ">

            <div className="max-w-[1100px] w-full mx-auto px-5 pt-16 pb-4 grid grid-cols-1 md:grid-cols-2 items-center gap-20 md:gap-10">

                {/* Chap tomon */}
                <div className="relative z-10 text-center md:text-left">

                    <p className="text-[#FFB800] font-semibold text-sm md:text-base mb-4 animate-fade-in">
                        {t.heroSubtitle}
                    </p>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight animate-fade-in">
                       {t.heroTitle1}
                        <span className="block text-[#FFB800]">
                            {t.heroTitle2}
                        </span>
                        
                        {t.heroTitle3}
                    </h1>

                    <p className="text-gray-400 text-base md:text-lg leading-7 md:leading-8 mt-6 max-w-md mx-auto md:mx-0 animate-fade-in">
                        {t.heroDescription}
                    </p>

                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8 animate-fade-in">

                        <Link
                            to="/menu"
                            className="group flex items-center gap-2 px-4 py-3 bg-[#FFB800] text-black font-extrabold rounded-xl hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
                        >
                            {t.heroMenuBtn}
                            <ArrowRight
                                size={20}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </Link>

                        <Link
                            to="/about"
                            className="px-4 py-3 bg-[#202020] border border-white/20 rounded-xl font-extrabold hover:bg-white/10 hover:scale-105 transition-all duration-300"
                        >
                           {t.heroAboutBtn}
                        </Link>

                    </div>
                </div>

                {/* O'ng tomon */}
                <div className="relative flex justify-center items-center animate-fade-in ">

                    {/* Orqa yorug'lik */}
                    <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] bg-[#FFB800]/65 rounded-full blur-[120px]"></div>

                    {/* Burger rasmi */}
                    <img
                        src="/burger1.png"
                        alt="Chukur Burger mazali burger"
                        loading="eager"
                        fetchPriority="high"
                        className="relative z-10 w-full max-w-[480px] object-contain drop-shadow-2xl  animate-floating "
                    />

                </div>

            </div>
        </section>
    );
}

export default Hero;
