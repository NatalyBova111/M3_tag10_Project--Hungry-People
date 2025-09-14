import { useState } from "react";
import type { FormEvent } from "react";
import Header from "../../components/header/Header";
import "./Booking.css"; 

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Header />

      {/* цель для кнопки-стрелки из хедера */}
      <section id="main" className="booking">
        <div className="booking__container">
          {/* ЛЕВАЯ колонка — форма / спасибо */}
          <div className="booking__text">
            <h2 className="booking__title">BOOK A TABLE</h2>
            <div className="booking__dash" />

            {submitted ? (
              <p className="booking__thanks" aria-live="polite">
                Thanks for dining with us.
              </p>
            ) : (
              <form className="booking__form" onSubmit={onSubmit} autoComplete="on">
                <input className="booking__input" name="name" placeholder="Name" />
                <input className="booking__input" name="email" type="email" placeholder="Email" />

                <input className="booking__input" name="phone" placeholder="Phone" />
                <select className="booking__input" name="people" defaultValue="">
                  <option value="" disabled>People</option>
                  <option>2</option><option>4</option><option>6</option>
                </select>

                <input className="booking__input" name="date" type="date" />
                <select className="booking__input" name="time" defaultValue="">
                  <option value="" disabled>Time</option>
                  <option>18:00</option><option>19:00</option><option>20:00</option>
                </select>

                <button type="submit" className="booking__btn">BOOK NOW</button>
              </form>
            )}
          </div>

          {/* ПРАВАЯ колонка — картинка и жёлтая рамка */}
 <div className="booking__card">
  <div className="booking__crop">
    <img src="/img/clock.png" alt="Clock" className="booking__img" />
  </div>
  <span className="booking__accent" aria-hidden="true" />
</div>


        </div>
      </section>

      {/* Служебная строка — на всю ширину, текст по центру */}
      <div className="booking__metaWrap">
        <p className="booking__meta">
          Mon – Fri: <b>8PM – 10PM</b>, Sat – Sun: <b>8PM – 3AM</b>. Phone:
          {" "}<b>+40 729 131 6377</b> / <b>+40 726 458 782</b>
        </p>
      </div>
    </>
  );
}
