
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

function AboutCTA() {
  const { t } = useLanguage();

  return (
    <section className="px-5 py-20">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#FFB800] to-[#e58a00] px-6 py-14 sm:px-12 sm:py-16 text-center">

          {/* DECORATION */}
          <div className="absolute w-64 h-64 bg-white/10 rounded-full blur-3xl -top-32 -left-20" />
          <div className="absolute w-64 h-64 bg-black/10 rounded-full blur-3xl -bottom-32 -right-20" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black leading-tight">
              {t.ctaTitle}
            </h2>

            <p className="text-black/75 mt-5 leading-7">
              {t.ctaDescription}
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-3 mt-8 bg-black text-white px-7 py-3.5 rounded-full font-bold hover:bg-[#181818] hover:scale-105 transition duration-300"
            >
              {t.ctaButton}
              <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutCTA;
