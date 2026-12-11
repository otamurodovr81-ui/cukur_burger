
import { Globe, Menu, Truck, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const [langOpen, setlangOpen] = useState(false);

    const { language, setLanguage, t } = useLanguage();

    const navLinks = [
        { name: t.home, path: "/" },
        { name: t.menu, path: "/menu" },
        { name: t.about, path: "/about" },
        { name: t.contact, path: "/contact" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-[#111111]/50 backdrop-blur-lg border-b border-white/10">

            <div className="max-w-[1100px] mx-auto flex items-center justify-between px-5 py-4">

                {/* Logo */}
                <Link to="/" className="text-2xl sm:text-3xl font-extrabold">
                    cukur<span className="text-[#FFB800]">Burger</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-9">
                    {navLinks.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `text-base font-medium transition-colors ${isActive
                                    ? "text-[#FFB800]"
                                    : "text-white hover:text-[#FFB800]"
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-2 md:gap-5">

                    {/* Language */}
                    <button
                        onClick={() => setlangOpen(!langOpen)}
                        className="w-10 h-10 flex items-center justify-center text-[#FFB800] hover:bg-white/5 rounded-lg transition cursor-pointer">
                        <Globe size={21} />
                    </button>

                    <Link
                        to="/contact"
                        className="flex gap-2 items-center px-4 py-2 bg-[#FFB800] rounded-xl text-black"
                    >
                        <Truck size={20} />
                        <span className=" hidden md:flex font-extrabold ">
                            Buyurtma
                        </span>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden w-10 h-10 flex items-center justify-center text-white hover:text-[#FFB800] transition"
                        aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? (
                            <X size={26} />
                        ) : (
                            <Menu size={26} />
                        )}
                    </button>

                </div>
            </div>
            
            {/* Language Dropdown */}
            {langOpen && (
                <nav className="absolute top-22 right-5 sm:right-20 flex flex-col gap-4 px-8 py-3 bg-[#FFB800] rounded-xl text-black font-extrabold border-2 ">

                    {/* Uzbek */}
                    <button
                        onClick={() => {
                            setLanguage("uz");
                            setlangOpen(false);
                        }}
                        className="flex gap-2 items-center cursor-pointer hover:text-white transition"
                    >
                        <img
                            src="https://flagcdn.com/w40/uz.png"
                            alt="UZ"
                            className="w-6 h-4 object-cover rounded-sm"
                        />
                        UZB
                        {language === "uz" && " ✓"}
                    </button>

                    {/* English */}
                    <button
                        onClick={() => {
                            setLanguage("en");
                            setlangOpen(false);
                        }}
                        className="flex gap-2 items-center cursor-pointer hover:text-white transition"
                    >
                        <img
                            src="https://flagcdn.com/w40/gb.png"
                            alt="EN"
                            className="w-6 h-4 object-cover rounded-sm"
                        />
                        ENG
                        {language === "en" && " ✓"}
                    </button>

                    {/* Russian */}
                    <button
                        onClick={() => {
                            setLanguage("ru");
                            setlangOpen(false);
                        }}
                        className="flex gap-2 items-center cursor-pointer hover:text-white transition"
                    >
                        <img
                            src="https://flagcdn.com/w40/ru.png"
                            alt="RU"
                            className="w-6 h-4 object-cover rounded-sm"
                        />
                        RUS
                        {language === "ru" && " ✓"}
                    </button>

                </nav>
            )}


            {/* Mobile Navigation */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen
                    ? "max-h-80 opacity-100 border-t border-white/10"
                    : "max-h-0 opacity-0"
                    }`}
            >
                <nav className="max-w-[1100px] mx-auto px-5 py-4 flex flex-col gap-2">

                    {navLinks.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                    ? "text-[#FFB800] bg-[#FFB800]/10"
                                    : "text-gray-300 hover:text-[#FFB800] hover:bg-white/5"
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}

                </nav>
            </div>

        </header>
    );
}

export default Header;
