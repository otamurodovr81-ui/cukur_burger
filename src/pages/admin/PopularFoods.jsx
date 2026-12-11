
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

import AddPopularFoodModal from "../../components/admin/popularFoods/AddPopularFoodModal";

function PopularFoods() {
    const [foods, setFoods] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mashhur taomlarni olish
    const getFoods = async () => {
        try {
            const response = await fetch(
                "https://cukur-burger-beckent-3.onrender.com/api/popular-foods"
            );

            if (!response.ok) {
                throw new Error("Taomlarni olishda xatolik!");
            }

            const data = await response.json();
            setFoods(data);

        } catch (error) {
            console.log("Xatolik:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getFoods();
    }, []);

    // Taomni o'chirish
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Ishonchingiz komilmi?",
            text: "Bu taom o'chiriladi!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ha, o'chirish",
            cancelButtonText: "Bekor qilish",
            confirmButtonColor: "#FFB800",
            cancelButtonColor: "#333",
            background: "#181818",
            color: "#fff",
        });

        if (!result.isConfirmed) return;

        try {
            const response = await fetch(
                `https://cukur-burger-beckent-3.onrender.com/api/popular-foods/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "O'chirishda xatolik!");
            }

            await getFoods();

            Swal.fire({
                toast: true,
                position: "top",
                icon: "success",
                title: "Maxsulot o'chirild",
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
        }
    };

    return (
        <div className="text-white">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">
                        Mashhur taomlar
                    </h1>

                    <p className="text-gray-400 text-sm mt-1">
                        Bosh sahifada ko‘rinadigan mashhur taomlarni boshqaring.
                    </p>
                </div>

                {foods.length < 3 && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center justify-center gap-2 bg-[#FFB800] text-black font-semibold px-5 py-3 rounded-xl hover:bg-[#FFB800]/50 transition cursor-pointer"
                    >
                        <Plus size={20} />
                        Mashhur taom qo‘shish
                    </button>
                )}
            </div>

            {/* Taomlar soni */}
            <div className="mt-6 bg-[#181818] border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <p className="text-gray-300">
                        Qo‘shilgan taomlar
                    </p>

                    <p className="text-[#FFB800] font-bold">
                        {foods.length} / 3
                    </p>
                </div>

                <div className="w-full h-2 bg-[#303030] rounded-full mt-3 overflow-hidden">
                    <div
                        className="h-full bg-[#FFB800] rounded-full transition-all"
                        style={{ width: `${(foods.length / 3) * 100}%` }}
                    />
                </div>

                {foods.length === 3 && (
                    <p className="text-sm text-gray-400 mt-3">
                        3 ta mashhur taom qo‘shilgan. Yangi taom qo‘shish uchun avval bittasini o‘chiring.
                    </p>
                )}
            </div>

            {/* Taomlar */}
            {isLoading ? (
                <div className="text-center py-16 text-gray-400">
                    Taomlar yuklanmoqda...
                </div>
            ) : foods.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {foods.map((item) => (
                        <div
                            key={item._id}
                            className="relative bg-[#181818] border border-white/10 rounded-xl p-4"
                        >
                            <div className="w-full h-48 rounded-lg overflow-hidden bg-[#202020]">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="mt-4 pr-10">
                                <h2 className="font-semibold text-lg truncate">
                                    {item.name}
                                </h2>

                                <p className="text-[#FFB800] font-bold mt-2">
                                    {Number(item.price).toLocaleString("uz-UZ")} so'm
                                </p>

                                <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                                    {item.description}
                                </p>
                            </div>

                            <button
                                onClick={() => handleDelete(item._id)}
                                className="absolute bottom-5 right-4 text-red-500 hover:text-red-400 p-2 cursor-pointer"
                                title="O'chirish"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mt-6 bg-[#181818] border border-white/10 rounded-xl py-16 text-center">
                    <p className="text-gray-400">
                        Hozircha mashhur taomlar mavjud emas.
                    </p>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <AddPopularFoodModal
                    onClose={() => setIsModalOpen(false)}
                    onFoodAdded={getFoods}
                />
            )}

        </div>
    );
}

export default PopularFoods;
