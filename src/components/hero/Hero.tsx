import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero__title">Hungry People</h1>
      <p className="hero__subtitle">
        Authentische italienische Küche – direkt aus dem Steinofen
      </p>
      <Link to="/menu" className="btn hero__btn">
        Speisekarte ansehen
      </Link>
    </section>
  );
}
