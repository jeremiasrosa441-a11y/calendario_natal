import { useEffect, useState } from "react";
import "./Day05.css";

const slides = [
  {
    type: "intro",
    title: "O nosso recap",
    text: "Fui ver tudo o que me escreveste por Whatsapp aye agora. Isto é o que encontrei.",
  },
  {
    type: "stat",
    label: "Mensagens que me enviaste",
    value: "138 438",
    caption: "Cada uma delas eu li e sou mesmo grato por ter recido elas todas",
  },
  {
    type: "stat",
    label: "A expressão que mais dizes",
    value: "Amo-te",
    caption: "Mais de 4 300 vezes. E eu nunca me canso de a ouvir(ou ler neste caso).",
  },
  {
    type: "stat",
    label: "A palavra que mais usas",
    value: "Amor",
    caption: "11 919 vezes. Acho que maior parte são para mim hahaha.",
  },
  {
    type: "list",
    label: "As tuas expressões favoritas",
    items: [
      "Tá tudo bem",
      "I miss u",
      "Amo-te imenso",
      "Sorry my love",
    ],
  },
  {
    type: "stat",
    label: "O dia em que mais falámos",
    value: "22 de março de 2026",
    caption: "917 mensagens num só dia.",
  },
  {
    type: "outro",
    title: "E ainda há tanto por escrever",
    text: "Obrigado por cada mensagem, Amor. Quero ler muitas mais hihihi.",
  },
];

export default function Day05() {
  const [index, setIndex] = useState(0);

  const isFirst = index === 0;
  const isLast = index === slides.length - 1;
  const slide = slides[index];

  function next() {
    setIndex((current) => Math.min(current + 1, slides.length - 1));
  }

  function previous() {
    setIndex((current) => Math.max(current - 1, 0));
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="day05">
      <div className={`day05__story day05__story--${index % 4}`}>
        <div className="day05__progress" aria-hidden="true">
          {slides.map((_, barIndex) => (
            <span
              key={barIndex}
              className={`day05__bar ${
                barIndex <= index ? "day05__bar--done" : ""
              }`}
            />
          ))}
        </div>

        <div key={index} className="day05__slide">
          {slide.label && (
            <p className="day05__label">{slide.label}</p>
          )}

          {slide.type === "intro" && (
            <>
              <h3 className="day05__title">{slide.title}</h3>
              <p className="day05__text">{slide.text}</p>
            </>
          )}

          {slide.type === "stat" && (
            <>
              <p className="day05__value">{slide.value}</p>
              <p className="day05__text">{slide.caption}</p>
            </>
          )}

          {slide.type === "list" && (
            <ol className="day05__list">
              {slide.items.map((item, itemIndex) => (
                <li key={item}>
                  <span>{itemIndex + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          )}

          {slide.type === "outro" && (
            <>
              <h3 className="day05__title">{slide.title}</h3>
              <p className="day05__text">{slide.text}</p>
            </>
          )}
        </div>

        <button
          type="button"
          className="day05__tap day05__tap--prev"
          onClick={previous}
          aria-label="Cartão anterior"
          disabled={isFirst}
        />
        <button
          type="button"
          className="day05__tap day05__tap--next"
          onClick={next}
          aria-label="Cartão seguinte"
          disabled={isLast}
        />
      </div>

      <div className="day05__controls">
        <button
          type="button"
          onClick={previous}
          disabled={isFirst}
          aria-label="Anterior"
        >
          ‹
        </button>

        <span>
          {index + 1} / {slides.length}
        </span>

        {isLast ? (
          <button
            type="button"
            onClick={() => setIndex(0)}
            aria-label="Ver outra vez"
          >
            ↺
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            aria-label="Seguinte"
          >
            ›
          </button>
        )}
      </div>
    </div>
  );
}