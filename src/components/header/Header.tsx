import type { ReactNode, MouseEvent } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

type HeaderProps = {
  showCtas?: boolean;
  children?: ReactNode;
};

export default function Header({ showCtas = true, children }: HeaderProps) {
  function scrollDown(e: MouseEvent<HTMLButtonElement>) {
    const header = (e.currentTarget as HTMLElement).closest(".header");
    if (!header) return;

    const anchor = document.getElementById("main");
    if (anchor) {
      anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    let sib = header.nextElementSibling as HTMLElement | null;
    while (sib && (sib.tagName === "SCRIPT" || sib.tagName === "STYLE")) {
      sib = sib.nextElementSibling as HTMLElement | null;
    }
    const fallback =
      sib ||
      (document.querySelector("main, section, article, .layout__main") as HTMLElement | null);

    if (fallback) {
      fallback.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollBy({ top: window.innerHeight, left: 0, behavior: "smooth" });
    }
  }

  return (
    <section className="header">
      <div className="header__overlay">
        {/* TOP: навигация слева/справа, штурвал по центру */}
        <div className="header__top">
          <div className="header__nav header__nav--left">
            <NavLink to="/" end className="header__link">HOME</NavLink>
            <NavLink to="/team" className="header__link">TEAM</NavLink>
          </div>

          <img className="header__wheel" src="/img/Vector.png" alt="" />

          <div className="header__nav header__nav--right">
            <NavLink to="/menu" className="header__link">MENU</NavLink>
            <NavLink to="/booking" className="header__link">BOOKING</NavLink>
          </div>
        </div>

        {/* Левая вертикальная подпись */}
        <div className="header__leftnote">Mon–Sun 10:00–22:00 • Book online</div>

        {/* Центр: children или дефолт */}
        <div className="header__center">
          {children ? (
            <div className="header__custom">{children}</div>
          ) : (
            <>
              <div className="header__subtitle">RESTAURANT</div>
              <h1 className="header__brand">HUNGRY PEOPLE</h1>
              <div className="header__dash" />
              {showCtas && (
                <div className="header__ctas">
                  <NavLink
                    to="/booking"
                    className={({ isActive }) =>
                      `btn header__btn ${isActive ? "" : "btn--ghost"}`
                    }
                  >
                    BOOK TABLE
                  </NavLink>

                  <NavLink
                    to="/menu"
                    className={({ isActive }) =>
                      `btn header__btn ${isActive ? "" : "btn--ghost"}`
                    }
                  >
                    EXPLORE
                  </NavLink>
                </div>
              )}
            </>
          )}
        </div>

  {/* Соцсети */}
<div className="header__social">
  <a href="#" aria-label="Facebook" className="socialdot">
    <img src="/img/facebook.png" alt="Facebook" />
  </a>
  <a href="#" aria-label="Twitter" className="socialdot">
    <img src="/img/twitter.png" alt="Twitter / X" />
  </a>
  <a href="#" aria-label="Instagram" className="socialdot">
    <img src="/img/instagram.png" alt="Instagram" />
  </a>
</div>
        {/* Кнопка-галочка по центру снизу */}
        <button
          type="button"
          className="header__scroll"
          aria-label="Scroll down"
          onClick={scrollDown}
        >
          <img src="/img/down-btn.png" alt="" />
        </button>
      </div>
    </section>
  );
}
