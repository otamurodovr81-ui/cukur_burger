import {  X } from "lucide-react";
import Swal from "sweetalert2";

function DeleteProductModal({ deleteProduct, onClose, onProductUpdated }) {

    // delete
    const handleDelete = async (id) => {

        
        try {
            const res = await fetch(`https://cukur-burger-beckent-3.onrender.com/api/products/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
                },
            });

            if (!res.ok) {
                throw new Error("Mahsulotni o'chirib bo'lmadi");
            }

            // setProducts((prev) => prev.filter((p) => p._id !== id));

            await onProductUpdated();
            onClose();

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

        } catch (err) {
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
        <div
            // onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className=" flex flex-col gap-8 items-center justify-center w-full max-w-sm bg-[#181818] border border-white/10 rounded-2xl p-6"
            >

                <h3 className="text-lg text-center font-semibold text-white">
                        Haqiqatan ham o‘chirmoqchimisiz?
                    </h3>
                
                <div className="flex items-center gap-6" >
                    <button onClick={onClose} className="px-4 py-2 rounded-xl border border-white cursor-pointer" >
                        Bekor qilish
                    </button>
                    <button
                        onClick={() => handleDelete(deleteProduct)}
                        className="px-4 py-2 rounded-xl bg-red-600 text-white border border-white cursor-pointer"
                    >
                        Ha, o'chirish
                    </button>
                </div>

            </div>

        </div>
    );
}

export default DeleteProductModal;