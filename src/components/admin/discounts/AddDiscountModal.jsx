import { X } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";

function AddDiscountModal({ onClose, onDiscountAdded }) {
    
    // const [price, setPrice] = useState("");
    // const [discount, setDiscount] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        discount: "",
        image: null,
        description: "",
    });

    console.log(formData);
    

    // chegrmani hisoblash 
    const discountPrice =
        Number(formData.price) -
        (Number(formData.price) * Number(formData.discount)) / 100;


    // malumotlarni qoshish
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            const data = new FormData();

            data.append("name", formData.name);
            data.append("category", formData.category);
            data.append("price", formData.price);
            data.append("discount", formData.discount);
            data.append("description", formData.description);
            data.append("image", formData.image);

            const res = await fetch(
                "https://cukur-burger-beckent-3.onrender.com/api/discounts",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                    body: data,
                }
            );

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.message || "Xatolik yuz berdi!");
            }


            await onDiscountAdded();
            onClose();

            Swal.fire({
                toast: true,
                position: "top",
                icon: "success",
                title: "Chegirma qo'shildi",
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,

                background: "#FFB800", // fon rangi
                color: "#000",         // matn rangi
                iconColor: "#000",     // ikonka rangi
            });
            
        } catch (error) {
            
            Swal.fire({
                toast: true,
                position: "top",
                icon: "error",
                title: "Xatolik",
                text: error.message,
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,
                background: "#181818",
                color: "#fff",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div
                onClick={onClose}
                className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
            
                <form
                    onSubmit={handleSubmit}
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-col gap-6 w-full max-w-lg bg-[#181818] border border-white/10 rounded-2xl p-6"
                >
            
                    <div className="flex items-center justify-between" >
                        <h2 className="text-white text-xl font-semibold">
                            Yangi mahsulot qo‘shish
                        </h2>
            
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition cursor-pointer"
                        >
                            <X size={22} />
                        </button>
                    </div>
            
                    {/* title */}
                    <div className="flex flex-col gap-2">
            
                        <label className="text-sm text-gray-300">
                            Mahsulot nomi
                        </label>
            
                        <input
                            name="name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            type="text"
                            placeholder="Masalan: Cheese Burger"
                            className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] transition"
                        />
            
                    </div>
            
                    {/* catigory va narx */}
                    <div className="flex items-center gap-4" >
                        {/* caticoris */}
                        <div className="flex flex-col gap-2 ">
            
                            <label className="text-sm text-gray-300">
                                M kategori
                            </label>
            
                            <select
                                name="category"
                                required
                                value={formData.category}
                                onChange={(e) =>
                                    setFormData({ ...formData, category: e.target.value })
                                }
                                className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] transition"
                            >
                                <option value="">Kategoriyani tanlang</option>
                                <option value="burger">Burger</option>
                                <option value="lavash">Lavash</option>
                                <option value="hot-dog">Hot-Dog</option>
                                <option value="pizza">Pizza</option>
                                <option value="ichimliklar">Ichimliklar</option>
                                <option value="boshqa-taomlar">Boshqa taomlar</option>
                            </select>
            
                        </div>
            
                        {/* Asl narx */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-300">
                                Asl narxi (so'm)
                            </label>

                            <input
                                name="price"
                                required
                                value={formData.price}
                                onChange={(e) =>
                                    setFormData({ ...formData, price: e.target.value })
                                }
                                type="number"
                                min="0"
                                placeholder="35000"
                                className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] transition"
                            />
                        </div>

                        {/* Chegirma foizi */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-300">
                                foizi (%)
                            </label>

                            <input
                                name="discount"
                                required
                                value={formData.discount}
                                onChange={(e) =>
                                    setFormData({ ...formData, discount: e.target.value })
                                }
                                type="number"
                                min="1"
                                max="99"
                                placeholder="20"
                                className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] transition"
                            />
                        </div>
                    </div>
                    <div className="bg-[#202020] rounded-xl p-4">
                        <p className="text-gray-400 text-sm">
                            Chegirmadagi narx
                        </p>

                        <h3 className="text-[#FFB800] text-xl font-bold">
                            {discountPrice > 0
                                ? `${Math.round(discountPrice).toLocaleString("uz-UZ")} so'm`
                                : "0 so'm"
                            }
                        </h3>
                    </div>
            
                    {/* rasim */}
                    <div className="flex flex-col gap-2 ">
            
                        <label className="text-sm text-gray-300">
                            Mahsulot rasmi
                        </label>
            
                        <input
                            type="file"
                            required
                            onChange={(e) =>
                                setFormData({ ...formData, image: e.target.files[0] })
                            }
                            accept="image/*"
                            className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-gray-400 file:bg-[#FFB800] file:text-black file:border-0 file:rounded-lg file:px-3 file:py-2 file:mr-4 file:font-medium"
                        />
            
                    </div>
            
                    {/* Tavsif */}
                    <div className="flex flex-col gap-2 ">
            
                        <label className="text-sm text-gray-300">
                            Mahsulot tavsifi
                        </label>
            
                        <textarea
                            name="description"
                            required
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                            rows="2"
                            placeholder="Mahsulot haqida qisqacha ma'lumot..."
                            className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] transition resize-none"
                        />
            
                    </div>
            
                    {/* Tugmalar */}
                    <div className="flex items-center gap-3 ">
            
                        <button
                            onClick={onClose}
                            type="button"
                            className="flex-1 bg-[#202020] hover:bg-[#303030] text-white py-3 rounded-xl transition cursor-pointer"
                        >
                            Bekor qilish
                        </button>
            
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 bg-[#FFB800] text-black font-semibold py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
                        >
                            {isLoading ? "Saqlanmoqda..." : "Saqlash"}
                        </button>
            
                    </div>
            
                </form>
            
            </div>
        </>
    );
}

export default AddDiscountModal;