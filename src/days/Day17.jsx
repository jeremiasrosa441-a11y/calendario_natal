import { useState } from "react";
import "./Day17.css";

const STORAGE_KEY = "natal-day17-solved";

/* ---------- Edita aqui ---------- */

const KEY = 9; // número de casas que cada letra foi empurrada (1 a 25)

const MESSAGE =
  "Se estás a ler isto, é porque descobriste o código, tal como descobriste o caminho até ao meu coração. Amo-te, Sónia. mais dp que ontem e menos do que amanha.";

const HINTS = [
  "Cada letra foi empurrada algumas casas no alfabeto. Roda o seletor até a mensagem fazer sentido.",
  "A chave tem a ver com o teu nome.",
  "É o número de letras de «Sónia»: 5.",
];

/* ---------- Cifra ---------- */

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function strip(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function shift(text, amount) {
  const n = ((amount % 26) + 26) % 26;

  return [...text]
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + n) % 26) + 65);
      }

      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + n) % 26) + 97);
      }

      return char;
    })
    .join("");
}

const CODED = shift(strip(MESSAGE), KEY);

function loadSolved() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Day17() {
  const [solved, setSolved] = useState(loadSolved);
  const [value, setValue] = useState(() => (loadSolved() ? KEY : 0));
  const [hintsShown, setHintsShown] = useState(0);

  const isCorrect = value === KEY;
  const displayed = isCorrect ? MESSAGE : shift(CODED, -value);

  function updateValue(next) {
    const clamped = Math.min(25, Math.max(0, next));
    setValue(clamped);

    if (clamped === KEY && !solved) {
      localStorage.setItem(STORAGE_KEY, "1");
      setSolved(true);
    }
  }

  return (
    <div className="day17">
      <p className="day17__intro">
        {solved
          ? "Descobriste! Sabia que ias conseguir. ♡"
          : "Tenho uma mensagem para ti, mas está em código. Consegues decifrá-la?"}
      </p>

      <section
        className={`day17__message${isCorrect ? " day17__message--solved" : ""}`}
        aria-live="polite"
      >
        <p className="day17__text">{displayed}</p>
      </section>

      <section className="day17__decoder">
        <div className="day17__control">
          <button
            type="button"
            className="day17__step"
            onClick={() => updateValue(value - 1)}
            aria-label="Diminuir chave"
          >
            −
          </button>

          <div className="day17__value" aria-label={`Chave ${value}`}>
            {value}
          </div>

          <button
            type="button"
            className="day17__step"
            onClick={() => updateValue(value + 1)}
            aria-label="Aumentar chave"
          >
            +
          </button>
        </div>

        <input
          className="day17__slider"
          type="range"
          min="0"
          max="25"
          value={value}
          onChange={(event) => updateValue(Number(event.target.value))}
          aria-label="Chave do código"
        />

        <div className="day17__alphabet" aria-hidden="true">
          {ALPHABET.map((letter) => (
            <span key={letter} className="day17__pair">
              <span className="day17__coded">{letter}</span>
              <span className="day17__decoded">{shift(letter, -value)}</span>
            </span>
          ))}
        </div>
      </section>

      {!solved && (
        <section className="day17__hints">
          {HINTS.slice(0, hintsShown).map((hint) => (
            <p key={hint} className="day17__hint">
              {hint}
            </p>
          ))}

          {hintsShown < HINTS.length && (
            <button
              type="button"
              className="day17__hint-button"
              onClick={() => setHintsShown((count) => count + 1)}
            >
              {hintsShown === 0 ? "Preciso de uma pista" : "Outra pista"}
            </button>
          )}
        </section>
      )}
    </div>
  );
}