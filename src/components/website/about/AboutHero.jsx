
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

function AboutHero() {
  
    const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden overflow-x-clip overflow-y-visible">
      <div className="max-w-[1200px] mx-auto px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 animate-fade-in">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            <span className="inline-block border border-[#FFB800] text-[#FFB800] rounded-full px-4 py-1 text-sm font-semibold mb-6">
              {t.heroBadge}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15]">
              {t.heroTitle}

              <span className="block text-[#FFB800] mt-1">
                {t.heroTitleAccent}
              </span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg leading-8 mt-6 max-w-xl">
              {t.heroDescription}
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-3 bg-[#FFB800] text-black font-bold px-6 py-3.5 rounded-2xl mt-8 hover:bg-[#e5a500] hover:scale-105 transition duration-300"
            >
              {t.menuButton}
              <ArrowRight size={20} />
            </Link>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            <div className="absolute inset-10 bg-[#FFB800]/20 blur-[100px] rounded-full" />

            <div className="absolute -inset-3 bg-[#FFB800]/10 blur-2xl rounded-3xl" />

            <img
              src="/home2.jpg"
              alt="Chukur Burger"
              className="relative w-full h-[350px] sm:h-[450px] object-cover rounded-3xl border border-white/10"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutHero;
