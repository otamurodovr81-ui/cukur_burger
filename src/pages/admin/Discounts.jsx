
import { useEffect, useState } from "react";
import { Plus, Percent, Trash2 } from "lucide-react";
import AddDiscountModal from "../../components/admin/discounts/AddDiscountModal";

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

        } catch (error) {
            alert(error.message);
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
                <div className=" mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {discounts.map((item) => (
                        <div
                            key={item._id}
                            className="bg-[#181818] rounded-xl p-4"
                        >
                            <h2 className="font-semibold">
                                {item.name}
                            </h2>

                            <button
                                onClick={()=> handleDelete(item._id)}
                                className="text-red-500 mt-3"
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
