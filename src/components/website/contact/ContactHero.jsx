
import { ArrowDown, MapPin } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

function ContactHero() {


    const { t } = useLanguage();

    return (
        <section className="relative pt-24 pb-20 overflow-x-clip overflow-y-visible">

            {/* Background glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-[#FFB800]/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative max-w-[1100px] mx-auto px-5 text-center animate-fade-in">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFB800]/20 bg-[#FFB800]/10 text-[#FFB800] text-sm font-semibold mb-6 ">
                    <MapPin size={16} />
                    {t.contactHeroBadge}
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight ">
                    {t.contactHeroTitle1}{" "}
                    <span className="text-[#FFB800]">
                        {t.contactHeroTitle2}{ " "}
                    </span>
                    <br className="hidden sm:block" />
                    {t.contactHeroTitle3}
                </h1>

                {/* Description */}
                <p className="max-w-xl mx-auto text-gray-400 text-sm sm:text-base leading-relaxed mt-6 ">
                    {t.contactHeroDesc}
                </p>

                {/* Button */}
                <button
                    onClick={() => {
                        document.getElementById("contact-info")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }}
                    className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#FFB800] text-black font-bold rounded-xl hover:bg-[#e5a600] hover:-translate-y-1 transition duration-300"
                >
                    {t.contactHeroButton}
                    <ArrowDown size={18} />
                </button>

            </div>
        </section>
    );
}

export default ContactHero;
