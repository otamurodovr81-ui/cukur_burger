
import { useEffect, useState } from "react";
import { Plus, Percent, Trash2 } from "lucide-react";
import AddDiscountModal from "../../components/admin/discounts/AddDiscountModal";
import Swal from "sweetalert2";

function Discounts() {
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [discounts, setDiscounts] = useState([]);
    

    // malumotlerni olish 
    const getDiscounts = async () => {
        try {
            const response = await fetch(
                "https://cukur-burger-beckent-3.onrender.com/api/discounts"
            );

            const data = await response.json();

            setDiscounts(data);

        } catch (error) {
            console.log("Xatolik:", error);
        }
    };
    
    useEffect(() => {
        getDiscounts();
    }, []);

    // Chegirmani o'chirish
    const handleDelete = async (id) => {

        const confirm = await Swal.fire({
            title: "Ishonchingiz komilmi?",
            text: "Bu chegirma butunlay o'chiriladi!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ha, o'chirilsin",
            cancelButtonText: "Bekor qilish",
            background: "#181818",
            color: "#fff",
            confirmButtonColor: "#FFB800",
            cancelButtonColor: "#555",
        });

        if (!confirm.isConfirmed) return;
        try {
            const response = await fetch(
                `https://cukur-burger-beckent-3.onrender.com/api/discounts/${id}`,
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

            await getDiscounts();

            
            Swal.fire({
                toast: true,
                position: "top",
                icon: "success",
                title: "Maxsulot o'chirildi",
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
        <div className=" text-white">

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">
                        Chegirmalar
                    </h1>

                    <p className="text-gray-400 mt-1">
                        Chegirmadagi mahsulotlarni boshqaring.
                    </p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full md:w-auto bg-[#FFB800] text-black px-4 py-3 rounded-xl font-semibold hover:bg-[#e5a600] hover:text-white transition cursor-pointer font-bold"
                >
                    <Plus size={20} />
                    Yangi chegirma qo'shish
                </button>
            </div>

            {discounts.length === 0 ? (
                <div className="bg-[#181818] mt-6 rounded-xl p-10 text-center">
                    <Percent
                        size={40}
                        className="mx-auto text-gray-500 mb-3"
                    />

                    <p className="text-gray-400">
                        Hozircha chegirmalar mavjud emas.
                    </p>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {discounts.map((item) => (
                        <div
                            key={item._id}
                            className="relative flex items-center gap-4 bg-[#181818] rounded-xl p-4"
                        >
                            {/* Rasm */}
                            <div className="w-28 h-28  shrink-0 rounded-lg overflow-hidden bg-[#202020]">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Ma'lumotlar */}
                            <div className="min-w-0 pr-8">
                                <h2 className="font-semibold truncate">
                                    {item.name}
                                </h2>

                                <p className="text-[#FFB800] mt-1 font-semibold">
                                    -{item.discount}%
                                </p>

                                <p className="text-gray-500 text-sm line-through mt-1">
                                    {Number(item.price).toLocaleString("uz-UZ")} so'm
                                </p>

                                <p className="text-white font-bold">
                                    {Number(item.discountPrice).toLocaleString("uz-UZ")} so'm
                                </p>
                            </div>

                            {/* O'chirish */}
                            <button
                                onClick={() => handleDelete(item._id)}
                                className="absolute top-4 right-4 px-2 py-2 rounded hover:bg-gray-800 text-red-500 cursor-pointer"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <AddDiscountModal
                    onClose={() => setIsModalOpen(false)}
                    onDiscountAdded={getDiscounts}
                />
            )}

        </div>
    );
}

export default Discounts;
