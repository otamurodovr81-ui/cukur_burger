import { Pencil, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import EditProductModal from "../../components/admin/products/EditProductModal";
import DeleteProductModal from "../../components/admin/products/DeleteProductModal";
import AddProductModal from "../../components/admin/products/AddProductModal";

function Products() {

    const [searchValue, setSearchValue] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    
    const [products, setProducts] = useState([]);

    // malumotlerni olish 
    const getProducts = async () => {
        try {
            const response = await fetch("https://cukur-burger-beckent-3.onrender.com/api/products");
            const data = await response.json();

            setProducts(data);
            console.log(data);
        } catch (error) {
            console.log("Xatolik:", error);
        } 
    };

    useEffect(() => {
        getProducts();
    }, []);



    
    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchValue.toLowerCase());

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (

        <>
            {/* sarlavha */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Ovqatlar
                    </h1>

                    <p className="text-gray-400 mt-1">
                        Restoran menyusidagi barcha ovqatlarni boshqaring.
                    </p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full md:w-auto bg-[#FFB800] text-black px-4 py-3 rounded-xl font-semibold hover:bg-[#e5a600] hover:text-white transition cursor-pointer font-bold">
                    + Yangi ovqat qo‘shish
                </button>

            </div>

            {/* qidiruv */}
            <div className="mt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div className="relative group w-full md:max-w-md">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#FFB800] transition-colors pointer-events-none"
                    />
                    <input
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        type="text"
                        placeholder="Ovqat nomini qidiring...."
                        className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white outline-none focus:border-[#FFB800] placeholder:text-gray-500"
                    />
                </div>

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full md:w-auto bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800]">
                    <option value="all">Barcha kategoriyalar</option>
                    <option value="burger">Burger</option>
                    <option value="lavash">Lavash</option>
                    <option value="hot-dog">Hot-dog</option>
                    <option value="pizza">Pizza</option>
                    <option value="ichimliklar">Ichimliklar</option>
                    <option value="boshqa-taomlar">Boshqa taomlar</option>
                </select>
            </div>

            <span className="text-[#FFB800] flex gap-4 mt-4">
                <h2> Jami maxsulot :</h2> {filteredProducts.length}
            </span>


            {/* maxsulotlar */}
            {filteredProducts.length === 0 ? (
                <div className="w-full min-h-[300px] mt-4 border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 p-4">
                    <Search size={40} className="text-gray-500" />

                    <h3 className="text-white font-semibold text-sm sm:textlg">
                        Ovqatlar mavjud emas!
                    </h3>

                    <p className="text-gray-500 text-sm text-center">
                        Qidiruv yoki kategoriya bo‘yicha mahsulot topilmadi.
                    </p>
                </div>
            ) : (
                <div className=" p-4 flex flex-col gap-6 mt-2 bg-[#111111] border border-white/10 rounded-2xl overflow-x-hidden max-h-[calc(100vh-280px)] overflow-y-auto products-scroll "
                >
                    {/* Responsive wrapper */}
                    {filteredProducts.map((product) => (
                        <div
                            key={product._id}
                            className="bg-[#181818] md:flex md:items-center md:justify-between border border-white/10 rounded-2xl p-4"
                        >
                            {/* Mahsulot ma'lumotlari */}
                            <div className="flex items-start md:items-center md:gap-6 gap-3">

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-20 h-20 shrink-0  border border-[#FFB800] rounded-xl object-cover"
                                />

                                <div className="flex-1 min-w-0 md:grid md:grid-cols-3 md:items-center md:gap-6">
                                    <h3 className="font-semibold text-white">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-gray-400 md:px-4 md:py-1 md:rounded-xl md:bg-[#FFB800]/10 md:text-center  ">
                                        {product.category}
                                    </p>

                                    <p className="text-[#FFB800] font-semibold mt-2 md:mt-0">
                                        {product.price.toLocaleString("uz-UZ")} so'm
                                    </p>
                                </div>

                            </div>

                            <div className="border-t md:hidden border-white/10 my-4" />

                            {/* Holati va amallar */}
                            <div className="flex items-center justify-between gap-8">

                                <span className="bg-green-500/15 text-green-400 px-3 py-1.5 rounded-full text-sm">
                                    ● Sotuvda
                                </span>

                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setEditingProduct(product)}
                                        className="text-gray-300 p-2 rounded hover:bg-gray-800 cursor-pointer transition">
                                        <Pencil size={18} />
                                    </button>

                                    <button
                                        onClick={() => setSelectedProduct(product._id)}
                                        className="text-red-500 p-2 rounded hover:bg-gray-800 cursor-pointer transition">
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* POST product Modal */}
            {isModalOpen && (
                <AddProductModal
                    onClose={() => setIsModalOpen(false)}
                    onProductAdded={getProducts}
                />
            )}

            {/* Edit product Modal*/}
            {editingProduct && (
                <EditProductModal
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                    onProductUpdated={getProducts}
                />
            )}
            
            {/* Delete product Modal */}
            {selectedProduct && (
                <DeleteProductModal
                    onClose={() => setSelectedProduct(null)}
                    deleteProduct={selectedProduct}
                    onProductUpdated={getProducts}
                />
            )}
        </>
    );
}

export default Products;