import { useTranslation } from "react-i18next";

function LocaleSwitcher() {
    const { i18n } = useTranslation();

    return (
        <select className="locale-switcher"
            value={i18n.resolvedLanguage}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
        >
            <option value="az">AZ</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
        </select>
    );
}

export default LocaleSwitcher;