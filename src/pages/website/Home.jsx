import Categories from "../../components/website/home/Categories";
import Hero from "../../components/website/home/Hero";
import PopularProducts from "../../components/website/home/PopularProducts";
import SpecialOffers from "../../components/website/home/SpecialOffers";

function Home() {
  return (
    <>
      <Hero />
      <SpecialOffers />
      <Categories />
      <PopularProducts />
    </>
  );
}

export default Home;