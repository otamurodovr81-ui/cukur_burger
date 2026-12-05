import {
    Phone,
    Truck,
    Clock,
    MapPin,
} from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

function ContactInfo() {

    const { t } = useLanguage();

    return (
        <section id="contact-info" className="py-16">
            <div className="max-w-[1100px] mx-auto px-5">

                <div className="flex flex-col lg:flex-row gap-6">

                    {/* Chap tomon */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-4 animate-fade-in">

                        {/* Restoran telefoni */}
                        <a  href="tel:+998901234567"
                            className="flex items-center gap-4 bg-[#1A1A1A] border border-white/10 rounded-2xl p-5 hover:border-[#FFB800]/50 transition">
                            <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#FFB800]/10 text-[#FFB800]">
                                <Phone size={25} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    {t.contactPhoneTitle}
                                </h3>
                                <span  className="text-[#FFB800] mt-1 block">
                                    +998 90 123 45 67
                                </span>
                                <p className="text-gray-500 text-sm mt-1">
                                    {t.contactPhoneDesc}
                                </p>
                            </div>
                        </a>

                        {/* Dastavka */}
                        <a  href="tel:+998911234567"
                            className="flex items-center gap-4 bg-[#1A1A1A] border border-white/10 rounded-2xl p-5 hover:border-[#FFB800]/50 transition">
                            <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#FFB800]/10 text-[#FFB800]">
                                <Truck size={25} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    {t.contactDeliveryTitle}
                                </h3>
                                <span  className="text-[#FFB800] mt-1 block">
                                    +998 91 123 45 67
                                </span>
                                <p className="text-gray-500 text-sm mt-1">
                                    {t.contactDeliveryDesc}
                                </p>
                            </div>
                        </a>

                        {/* Ish vaqti */}
                        <div className="flex items-center gap-4 bg-[#1A1A1A] border border-white/10 rounded-2xl p-5 hover:border-[#FFB800]/50 transition">
                            <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#FFB800]/10 text-[#FFB800]">
                                <Clock size={25} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                  {t.contactHoursTitle}
                                </h3>
                                <p className="text-[#FFB800] mt-1">
                                    09:00 – 23:00
                                </p>
                                <p className="text-gray-500 text-sm mt-1">
                                    {t.contactHoursDesc}
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* O'ng tomon: Xarita */}
                    <div className="w-full lg:w-1/2 min-h-[350px] rounded-2xl overflow-hidden border-2 border-[#FFB800]/90  animate-fade-in">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242.74690002476734!2d60.58796560528707!3d41.5618759523834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc9674da1a233%3A0xbf05273e59b507f4!2sCukur%20burger!5e0!3m2!1suz!2s!4v1796454566504!5m2!1suz!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: "350px" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title={t.contactMapTitle}
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}

export default ContactInfo;