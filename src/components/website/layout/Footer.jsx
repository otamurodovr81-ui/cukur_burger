
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { FaFacebook, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

function Footer() {

  const {t} = useLanguage();


  const pages = [
    { name: "home", path: "/" },
    { name: "menu", path: "/menu" },
    { name: "about", path: "/about" },
    { name: "contact", path: "/contact" },
  ];

  const menuItems = [
    "footerMenuBurger",
    "footerMenuLavash",
    "footerMenuHotdog",
    "footerMenuPizza",
    "footerMenuDrinks"
  ];

  const contacts = [
    {
      icon: Phone,
      title: "footerPhone",
      value: "+998 99 450 67 67",
      link: "tel:+998994506767",
    },
    {
      icon: MapPin,
      title: "footerAddress",
      value: "footerAddressValue",
    },
    {
      icon: Clock,
      title: "footerWorkHours",
      value: "10:00 — 23:00",
    },
  ];

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-14 sm:pt-16">

      <div className="max-w-[1100px] mx-auto px-5">

        {/* Main Footer */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12">

          {/* 1. Logo */}
          <div>
            <Link to="/" className="text-xl sm:text-3xl font-extrabold">
              cukur<span className="text-[#FFB800]">Burger</span>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-xs">
              {t.footerDescription}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">

              <a
                href="https://instagram.com/cukur_burger"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-[#FFB800] md:bg-white/5 flex items-center justify-center text-black md:text-gray-400 hover:bg-[#FFB800] hover:text-black transition"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://t.me/cukur_burger"
                aria-label="Telegram"
                className="w-10 h-10 rounded-xl bg-[#FFB800] md:bg-white/5 flex items-center justify-center text-black md:text-gray-400 hover:bg-[#FFB800] hover:text-black transition"
              >
                <Send size={19} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-[#FFB800] md:bg-white/5 flex items-center justify-center text-black md:text-gray-400 hover:bg-[#FFB800] hover:text-black transition"
              >
                <FaFacebook size={19} />
              </a>

            </div>
          </div>

          {/* 2. Pages */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              {t.footerPagesTitle}
            </h3>

            <ul className="space-y-4">
              {pages.map((page) => (
                <li key={page.path}>
                  <Link
                    to={page.path}
                    className="text-gray-400 hover:text-[#FFB800] transition text-sm flex items-center gap-2 group"
                  >
                    {t[page.name]}

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Menu */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
             {t.footerMenuTitle}
            </h3>

            <ul className="space-y-4">
              {menuItems.map((item) => (
                <li key={item}>
                  <Link
                    to="/menu"
                    className="text-gray-400 hover:text-[#FFB800] transition text-sm flex items-center gap-2 group"
                  >
                    {t[item]}

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact */}
          <div>
            <h3 className="text-white [340px]:text-12 text-lg font-bold mb-6">
              {t.footerContactTitle}
            </h3>

            <div className="space-y-5">
              {contacts.map((contact) => {
                const Icon = contact.icon;

                return (
                  <div
                    key={contact.title}
                    className="flex items-start gap-3"
                  >
                    <Icon
                      size={19}
                      className="text-[#FFB800] mt-1 shrink-0"
                    />

                    <div>
                      <p className="text-gray-500 text-xs mb-1">
                        {t[contact.title]}
                      </p>

                      {contact.link ? (
                        <a
                          href={contact.link}
                          className="text-gray-300  min-[320px]:text-[12px] md:text-sm hover:text-[#FFB800] transition"
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p className="text-gray-300 text-sm">
                          {contact.value === "footerAddressValue"
                            ? t[contact.value]
                            : contact.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} Cukur Burger.{t.footerRights}
          </p>

          <p className="text-gray-500 text-xs">
            {t.heroSubtitle}
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
