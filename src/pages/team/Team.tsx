import Header from "../../components/header/Header";
import "./Team.css";

export default function Team() {
  return (
    <>
      <Header />

      <section className="team">
        <div className="team__container">
          {/* слева — фото + жёлтый квадрат (зеркально блока Home) */}
          <div className="team__visual">
            <div className="team__card">
              <img
                src="/img/bild2.jpg"
                alt="Our chef at work"
                className="team__img"
              />
              <img
                src="/img/about-img.png"
                alt=""
                className="team__accent"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* справа — текст (белый поверх фоновой картинки) */}
          <div className="team__text">
            <h2 className="team__title">OUR TEAM</h2>
            <div className="section__dash" />
            <p className="team__lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at velit
              maximus, molestie est a, tempor magna.
            </p>
            <p className="team__para">
              Integer ullamcorper neque eu purus euismod, ac faucibus mauris posuere.
              Morbi non ultrices ligula. Sed dictum enim vel ullamcorper feugiat. Duis
              volutpat eros a sollicitudin tempor. Nam nec quam at sem condimentum
              sollicitudin.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
