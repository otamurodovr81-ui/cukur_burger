import { createContext, useContext, useState } from "react";

import uz from "../locales/uz";
import ru from "../locales/ru";
import en from "../locales/en";

const LanguageContext = createContext();

const translations = {
    uz,
    ru,
    en,
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("uz");

    const t = translations[language];

    return (
        <LanguageContext.Provider
            value={{ language, setLanguage, t }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}