import { useState } from "react";

function EditProductModal({ product, onClose, onProductUpdated }) {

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

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
            <form
                action=""
                className="flex flex-col gap-6 w-full max-w-lg bg-[#181818] border border-white/10 rounded-2xl p-6"
            >
                

            </form>
            
        </div>
    );
}

export default EditProductModal;