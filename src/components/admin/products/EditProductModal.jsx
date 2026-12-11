import { X } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";

function EditProductModal({ product, onClose, onProductUpdated }) {


    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description || "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // malumotni ozgartirish 
    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true)

        try {
            const formDataToSend = new FormData();

            formDataToSend.append("name", formData.name);
            formDataToSend.append("category", formData.category);
            formDataToSend.append("price", formData.price);
            formDataToSend.append("description", formData.description);

            if (formData.image) {
                formDataToSend.append("image", formData.image);
            }

            const response = await fetch(
                `https://cukur-burger-beckent-3.onrender.com/api/products/${product._id}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                    body: formDataToSend,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Yangilashda xatolik");
            }

            await onProductUpdated();
            onClose();

            Swal.fire({
                toast: true,
                position: "top",
                icon: "success",
                title: "Maxsulot o'zgartirildi ",
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,
                        
                background: "#FFB800", // fon rangi
                color: "#000",         // matn rangi
                iconColor: "#000",     // ikonka rangi
            });

        } catch (error) {
            console.log("Xatolik:", error);
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
            <form
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-[#181818] border border-white/10 rounded-2xl p-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white ">
                        Mahsulotni tahrirlash
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition cursor-pointer"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Mahsulot nomi */}
                <label className="block text-gray-300 mb-2">
                    Mahsulot nomi
                </label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FFB800] mb-4"
                />

                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Kategoriya */}
                    <div className="flex flex-col gap-2 " >
                        <label className="block text-gray-300 ">
                            Kategoriya
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FFB800] mb-4"
                        >
                            <option value="burger">Burger</option>
                            <option value="lavash">Lavash</option>
                            <option value="hot-dog">Hot-dog</option>
                            <option value="pizza">Pizza</option>
                            <option value="ichimliklar">Ichimliklar</option>
                            <option value="boshqa-taomlar">Boshqa taomlar</option>
                        </select>
                    </div>
                

                    {/* Narx */}
                    <div className="flex flex-col gap-2 " >
                        <label className="block text-gray-300 ">
                            Narxi
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FFB800] mb-4"
                        />
                    </div>
                </div>

                {/* Tavsif */}
                <label className="block text-gray-300 mb-2">
                    Tavsif
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-[#FFB800] mb-4 resize-none"
                    rows="3"
                />

                {/* Rasm */}
                <label className="block text-gray-300 mb-2">
                    Yangi rasm
                </label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setFormData((prev) => ({
                            ...prev,
                            image: e.target.files[0],
                        }))
                    }
                    className="w-full text-[#FFB800] mb-6  cursor-pointer"
                />

                {/* Tugmalar */}
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 bg-[#303030] text-white py-3 rounded-xl hover:bg-[#404040] transition cursor-pointer"
                    >
                        Bekor qilish
                    </button>

                    <button
                        disabled={isLoading}
                        type="submit"
                        className={`flex-1  text-black font-semibold py-3 rounded-xl  transition  cursor-pointer hover:bg-[#FFB800]/50 ${isLoading ? "bg-[#FFB800]/20" : "bg-[#FFB800]"}`}
                    >
                        {isLoading ? (
                                <>
                                    Bajarilmoqda...
                                </>
                            ) : (
                                <>
                                  Saqlash                                   
                                </>
                            )}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditProductModal;