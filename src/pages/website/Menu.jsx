import { useEffect, useState } from "react";
import MenuCategories from "../../components/website/menu/MenuCategories";
import ProductGrid from "../../components/website/menu/ProductGrid";
import products from "../../data/products";
import MenuHero from "../../components/website/menu/MenuHero";

function Menu() {

  const [activeCategory, setActiveCategory] = useState("burger");
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [categoryLoading, setCategoryLoading] = useState(false);

  // debaunse
  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
        setDebouncedSearch(searchValue);
        setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [searchValue]);
  


  // 
  const filteredProducts = products.filter((product) => {
    const matchesCategory = product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      product.description.toLowerCase().includes(searchValue.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className="max-w-[1100px] w-full mx-auto pt-10 pb-20 px-5" >
        <MenuHero />
        <MenuCategories
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
        <ProductGrid
          products={filteredProducts}
          loading={loading}
        />
      </div>
      
    </>
  );
}

export default Menu;