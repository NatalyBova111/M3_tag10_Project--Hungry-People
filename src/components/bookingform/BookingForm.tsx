import { useState } from "react";
import "./BookingForm.css";

type FormState = {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
};

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    date: "",
    time: "18:00",
    guests: 2,
  });

  function update<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bookingform__submitted">
        <h2>Booking – abgeschickt ✅</h2>
        <p className="bookingform__msg">
          Vielen Dank! Wir haben Ihre Anfrage erhalten.
        </p>
      </div>
    );
  }

  return (
    <form className="bookingform" onSubmit={onSubmit}>
      <h2>Тisch reservieren</h2>
      <div className="bookingform__grid">
        <input
          className="input"
          placeholder="Name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          required
        />
        <input
          className="input"
          type="email"
          placeholder="E-Mail"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />
        <input
          className="input"
          type="date"
          value={form.date}
          onChange={(e) => update("date", e.target.value)}
          required
        />
        <input
          className="input"
          type="time"
          value={form.time}
          onChange={(e) => update("time", e.target.value)}
          required
        />
        <input
          className="input"
          type="number"
          min={1}
          max={12}
          value={form.guests}
          onChange={(e) => update("guests", Number(e.target.value))}
          required
        />
      </div>
      <button className="btn" type="submit">
        Jetzt buchen
      </button>
    </form>
  );
}
