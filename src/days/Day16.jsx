import { useState } from "react";
import "./Day16.css";

const START_YEAR = 2026;

const futures = [
  {
    id: "5",
    years: 5,
    emoji: "🏡",
    title: "Daqui a 5 anos",
    text: "Já vivemos juntos, num sítio só nosso a que chamamos casa. Com o nosso Salsicha, claro. E o final do dia é a melhor parte, porque vamos dormir juntos todas as noites.",
  },
  {
    id: "10",
    years: 10,
    emoji: "👨‍👩‍👧",
    title: "Daqui a 10 anos",
    text: "Já estamos casados e temos uma família formada. Vejo-te a ser a melhor mãe do mundo e espero que os nossos filhos tenham os teus olhos lindos.",
  },
  {
    id: "40",
    years: 40,
    emoji: "👵🏻👴🏻",
    title: "Daqui a 40 anos",
    text: "Eu, se calhar, careca, e tu com cabelos brancos, mas mesmo assim a escolher-te todos os dias e todas as noites. A achar-te a mulher mais linda do mundo e a querer passar contigo a minha vida inteira.",
  },
];

export default function Day16() {
  const [selected, setSelected] = useState(0);
  const current = futures[selected];

  return (
    <div className="day16">
      <p className="day16__intro">
        Como é que eu nos vejo no futuro? Toca em cada paragem.
      </p>

      <div className="day16__timeline" role="tablist" aria-label="Futuro">
        <span className="day16__line" aria-hidden="true" />
        <span
          className="day16__progress"
          aria-hidden="true"
          style={{ width: `${(selected / (futures.length - 1)) * 100}%` }}
        />

        {futures.map((future, index) => (
          <button
            key={future.id}
            type="button"
            role="tab"
            aria-selected={index === selected}
            className={`day16__stop${
              index === selected ? " day16__stop--active" : ""
            }${index < selected ? " day16__stop--passed" : ""}`}
            onClick={() => setSelected(index)}
          >
            <span className="day16__dot">{future.emoji}</span>
            <span className="day16__stop-years">+{future.years} anos</span>
            <span className="day16__stop-year">
              {START_YEAR + future.years}
            </span>
          </button>
        ))}
      </div>

      <article key={current.id} className="day16__card" role="tabpanel">
        <span className="day16__card-emoji" aria-hidden="true">
          {current.emoji}
        </span>
        <h2 className="day16__card-title">{current.title}</h2>
        <p className="day16__card-year">{START_YEAR + current.years}</p>
        <p className="day16__card-text">{current.text}</p>
      </article>
    </div>
  );
}