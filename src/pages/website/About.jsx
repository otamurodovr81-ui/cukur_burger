
import AboutCTA from "../../components/website/about/AboutCTA";
import AboutFeatures from "../../components/website/about/AboutFeatures";
import AboutHero from "../../components/website/about/AboutHero";
import AboutStory from "../../components/website/about/AboutStory";

function About() {
  return (
    <main className="bg-[#111111]/50 text-white min-h-screen">
      <AboutHero />
      <AboutStory />
      <AboutFeatures />
      <AboutCTA/>
    </main>
  );
}

export default About;
