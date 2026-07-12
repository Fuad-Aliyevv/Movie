import { useTranslation } from "react-i18next";
import LocaleSwitcher from "./LocaleSwitcher";

function Header() {
  const { t } = useTranslation();

  return (
    <header className="header">
      <div className="logo">
        <h2>MovieHub 🎬</h2>
      </div>

      <nav className="nav">
        <a href="#">{t("home")}</a>
        <a href="#">{t("movies")}</a>
        <a href="#">{t("about")}</a>
      </nav>

      <LocaleSwitcher />
    </header>
  );
}

export default Header;