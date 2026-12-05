import Footer from "./Footer";
import Header from "./Header";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col">
      <Header />

      <main className="flex-1">
        {children}
      </main>

      <Footer/>
    </div>
  );
}

export default MainLayout;