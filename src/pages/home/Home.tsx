import { NavLink } from "react-router-dom";
import Header from "../../components/header/Header";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Header>
        <div className="header__subtitle">RESTAURANT</div>
        <h1 className="header__brand">HUNGRY PEOPLE</h1>
        <div className="header__dash" />
        <div className="header__ctas">
          {/* BOOK TABLE — базово жёлтая */}
          <NavLink to="/booking" className="btn header__btn">
            BOOK TABLE
          </NavLink>
          {/* EXPLORE — базово прозрачная, станет жёлтой на /menu */}
          <NavLink to="/menu" className="btn btn--ghost header__btn">
            EXPLORE
          </NavLink>
        </div>
      </Header>

      {/* цель для кнопки-галочки из хедера */}
      <section id="main" className="home about">
        <div className="about__container">
          {/* левая колонка — текст */}
          <div className="about__text">
<h2 className="about__title">ABOUT US</h2>
<div className="section__dash" />
            <p className="about__lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at velit
              maximus, molestie est a, tempor magna.
            </p>
            <p className="about__para">
              Integer ullamcorper neque eu purus euismod, ac faucibus mauris posuere.
              Morbi non ultrices ligula. Sed dictum enim vel ullamcorper feugiat. Duis
              volutpat eros a sollicitudin tempor. Nam nec quam at sem condimentum
              sollicitudin.
            </p>
          </div>

          {/* правая колонка — фото + жёлтый квадрат */}
          
          
<div className="about__visual">
<div className="about__card">
  <img src="/img/bild.jpg" alt="Restaurant interior" className="about__img" />
  <span className="about__accent" aria-hidden="true" />
</div>
</div>



        </div>
      </section>
    </>
  );
}
