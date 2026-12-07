import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import { useState } from "react";

function AdminLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#080808] text-white">
            <div className="flex">
                {/* Sidebar */}
                <AdminSidebar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    />
                )}

                {/* Main content */}
                <main className="flex-1">
                    {/* Header */}
                    <AdminHeader
                        setSidebarOpen={setSidebarOpen}
                    />

                    {/* Page content */}
                    <section className="px-4 sm:px-10 py-4">
                        <Outlet />
                    </section>
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;