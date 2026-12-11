
import { useState } from "react";
import { X } from "lucide-react";
import Swal from "sweetalert2";

function AddPopularFoodModal({ onClose, onFoodAdded }) {
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        image: null,
        description: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            const data = new FormData();

            data.append("name", formData.name);
            data.append("price", formData.price);
            data.append("image", formData.image);
            data.append("description", formData.description);

            const response = await fetch(
                "https://cukur-burger-beckent-3.onrender.com/api/popular-foods",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                    body: data,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Xatolik yuz berdi!");
            }

            await onFoodAdded();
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
                background: "#181818",
                color: "#fff",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
            <form
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col gap-5 w-full max-w-lg bg-[#181818] border border-white/10 rounded-2xl p-6 max-h-[90vh] overflow-y-auto products-scroll"
            >
                <div className="flex items-center justify-between">
                    <h2 className="text-white text-xl font-semibold">
                        Mashhur taom qo‘shish
                    </h2>

                    <button type="button" onClick={onClose}>
                        <X size={22} className="text-gray-400 hover:text-white cursor-pointer" />
                    </button>
                </div>

                {/* Taom nomi */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-300">Taom nomi</label>

                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Masalan: Cheese Burger"
                        className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800]"
                    />
                </div>

                {/* Narxi */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-300">
                        Narxi (so'm)
                    </label>

                    <input
                        type="number"
                        required
                        min="1"
                        value={formData.price}
                        onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                        }
                        placeholder="35000"
                        className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800]"
                    />
                </div>

                {/* Rasm */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-300">Taom rasmi</label>

                    <input
                        type="file"
                        required
                        accept="image/*"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                image: e.target.files[0],
                            })
                        }
                        className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-gray-400 file:bg-[#FFB800] file:text-black file:border-0 file:rounded-lg file:px-3 file:py-2 file:mr-4"
                    />
                </div>

                {/* Tavsif */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-300">
                        Taom tavsifi
                    </label>

                    <textarea
                        required
                        rows="3"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value,
                            })
                        }
                        placeholder="Taom haqida qisqacha ma'lumot..."
                        className="w-full bg-[#202020] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#FFB800] resize-none"
                    />
                </div>

                {/* Tugmalar */}
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 bg-[#202020] text-white py-3 rounded-xl hover:bg-[#303030]cursor-pointer "
                    >
                        Bekor qilish
                    </button>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-[#FFB800] text-black font-semibold py-3 rounded-xl disabled:opacity-50 hover:bg-[#FFB800]/50 cursor-pointer"
                    >
                        {isLoading ? "Saqlanmoqda..." : "Saqlash"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddPopularFoodModal;
