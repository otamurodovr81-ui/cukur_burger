import { NavLink } from "react-router-dom";
import {
  Utensils,
  Percent,
  Tags,
  Store,
  X,
} from "lucide-react";

function AdminSidebar({sidebarOpen, setSidebarOpen }) {
    return (
        <aside className={`
         fixed inset-y-0 left-0 z-50
         w-64 min-h-screen
         bg-[#111111] border-r border-white/10 p-5
         transform transition-transform duration-400
         lg:static lg:translate-x-0 lg:shrink-0
         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
            <div className="flex items-center justify-between mb-10">
                <h1 className="text-2xl font-bold  p">
                    cukur<span className="text-[#FFB800]">Admin</span>
                </h1>
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden p-2 rounded-lg hover:bg-[#202020]"
                >
                    <X size={22} />
                </button>
            </div>

            <nav className="flex flex-col gap-2">
                <NavLink
                    to="/admin/products"
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                            ? "bg-[#FFB800] text-black font-semibold"
                            : "text-gray-400 hover:bg-[#202020] hover:text-white"
                        }`
                    }

                >
                    <Utensils size={20} />
                    <span>Ovqatlar</span>
                </NavLink>

                <NavLink
                    to="/admin/discounts"
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                            ? "bg-[#FFB800] text-black font-semibold"
                            : "text-gray-400 hover:bg-[#202020] hover:text-white"
                        }`
                    }
                >
                    <Percent size={20} />
                    <span>Chegirmalar</span>
                </NavLink>

                <NavLink
                    to="/admin/categories"
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                            ? "bg-[#FFB800] text-black font-semibold"
                            : "text-gray-400 hover:bg-[#202020] hover:text-white"
                        }`
                    }
                >
                    <Tags size={20} />
                    <span>Kategoriyalar</span>
                </NavLink>

                <NavLink
                    to="/admin/restaurant"
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                            ? "bg-[#FFB800] text-black font-semibold"
                            : "text-gray-400 hover:bg-[#202020] hover:text-white"
                        }`
                    }
                >
                    <Store size={20} />
                    <span>Restoran ma'lumotlari</span>
                </NavLink>
            </nav>
        </aside>
    );
}

export default AdminSidebar;