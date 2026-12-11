
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

function AboutStory() {
  const { t } = useLanguage();

  const features = [
    t.feature1,
    t.feature2,
    t.feature3,
  ];

  return (
    <section className="py-20 px-5 overflow-x-clip overflow-y-visible">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* IMAGE */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-3 bg-[#FFB800]/10 blur-2xl rounded-3xl" />

          <img
            src="home.jfif"
            alt="Chukur Burger"
            className="relative w-full h-[350px] sm:h-[450px] object-cover rounded-3xl border border-white/10"
          />
        </div>

        {/* CONTENT */}
        <div className="order-1 lg:order-2">

          <span className="text-[#FFB800] font-semibold uppercase tracking-widest text-sm">
            {t.storyLabel}
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight">
            {t.storyTitle}
            <span className="text-[#FFB800]">
              {" "}{t.storyTitleAccent}
            </span>
          </h2>

          <p className="text-gray-400 leading-8 mt-6">
            {t.storyDescription}
          </p>

          <p className="text-gray-400 leading-8 mt-4">
            {t.storyDescription2}
          </p>

          <div className="mt-7 space-y-4">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2
                  size={21}
                  className="text-[#FFB800] shrink-0"
                />

                <span className="text-gray-200">
                  {item}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutStory;
