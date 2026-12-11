import { LogOut, Menu, User2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function AdminHeader({ setSidebarOpen }) {

  // chiqish
  async function handleLogout() {
    const result = await Swal.fire({
      title: "Ishonchingiz komilmi?",
      text: "Admin qismidan chiqmoqchimisiz?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Ha, chiqish",
      cancelButtonText: "Bekor qilish",
      background: "#181818",
      color: "#fff",
      confirmButtonColor: "#FFB800",
      cancelButtonColor: "#555",
    });

    if (!result.isConfirmed) return;

    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  }

  const navigate = useNavigate();

  return (
    <header className="h-16 px-6 py-8 flex items-center justify-between bg-[#111111] border-b border-white/10">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-[#202020] transition"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-lg font-semibold p-1 rounded-full border-2 border-[#FFB800] text-[#FFB800]">
            <User2 size={22} />
          </div>
          <h2 className=" hidden min-[400px]:inline text-[#FFB800] text-xl font-bold">
            Admin
          </h2>
        </div>

      </div>

      <button
        onClick={() => handleLogout()}
        className=" flex gap-2 items-center px-4 py-2 rounded-lg bg-[#FFB800] text-black hover:bg-[#FFB800]/50 transition  font-medium cursor-pointer">
        <LogOut size={18} />
        Chiqish
      </button>
    </header>
  );
}

export default AdminHeader;