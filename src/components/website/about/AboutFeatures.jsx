
import { Leaf, Utensils, HeartHandshake } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

function AboutFeatures() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Leaf,
      title: t.card1Title,
      description: t.card1Description,
    },
    {
      icon: Utensils,
      title: t.card2Title,
      description: t.card2Description,
    },
    {
      icon: HeartHandshake,
      title: t.card3Title,
      description: t.card3Description,
    },
  ];

  return (
    <section className="py-20 px-5">
      <div className="max-w-[1200px] mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#FFB800] uppercase tracking-widest text-sm font-semibold">
            {t.featuresLabel}
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-4">
            {t.featuresTitle}{" "}
            <span className="text-[#FFB800]">
              {t.featuresTitleAccent}
            </span>
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            {t.featuresDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#111111] border border-white/10 rounded-2xl p-8 hover:border-[#FFB800]/50 transition duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#FFB800]/10 flex items-center justify-center mb-6 group-hover:bg-[#FFB800] transition duration-300">
                  <Icon
                    size={28}
                    className="text-[#FFB800] group-hover:text-black transition duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AboutFeatures;
