import { useState } from "react";
import "./Day18.css";

const CHECKED_KEY = "natal-day18-checked";
const CUSTOM_KEY = "natal-day18-custom";

const items = [
  { id: "aurora", text: "Ver uma aurora boreal juntos" },
  { id: "japao", text: "Viajar até ao Japão e comer sushi na terra dele" },
  { id: "piquenique", text: "Fazer um piquenique ao pôr do sol e na praia" },
  { id: "danca", text: "Dançar salsa, quarteto ou bachata juntos" },
  { id: "salsicha", text: "Ter o nosso Salsicha a correr lá por casa" },
  { id: "domingo", text: "Acordar num domingo sem despertador ao teu lado na nossa futura casa" },
  { id: "estrada", text: "Fazer uma viagem de cruceiro" },
  { id: "nascer", text: "Ver o nascer do sol abraçados" },
  { id: "mar", text: "Passear na praia no inverno, de mão dada" },
  { id: "neve", text: "Passar um Natal na neve juntos" },
  { id: "cozinha", text: "Cozinhar uma receita nova todas as semanas" },
  { id: "cartas", text: "Escrever cartas para abrirmos daqui a 10 anos" },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function Day18() {
  const [checked, setChecked] = useState(() => load(CHECKED_KEY, []));
  const [custom, setCustom] = useState(() => load(CUSTOM_KEY, []));
  const [draft, setDraft] = useState("");

  const all = [...items, ...custom];
  const total = all.length;
  const done = all.filter((item) => checked.includes(item.id)).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const allDone = total > 0 && done === total;

  function toggle(id) {
    const next = checked.includes(id)
      ? checked.filter((value) => value !== id)
      : [...checked, id];

    save(CHECKED_KEY, next);
    setChecked(next);
  }

  function addCustom(event) {
    event.preventDefault();

    const text = draft.trim();
    if (!text) return;

    const item = { id: `c-${Date.now()}`, text, custom: true };
    const next = [...custom, item];

    save(CUSTOM_KEY, next);
    setCustom(next);
    setDraft("");
  }

  function removeCustom(id) {
    const nextCustom = custom.filter((item) => item.id !== id);
    const nextChecked = checked.filter((value) => value !== id);

    save(CUSTOM_KEY, nextCustom);
    save(CHECKED_KEY, nextChecked);
    setCustom(nextCustom);
    setChecked(nextChecked);
  }

  return (
    <div className="day18">
      <p className="day18__intro">
        {allDone
          ? "Então está combinado. Temos uma vida inteira para fazer tudo isto. ♡"
          : "Coisas que quero viver contigo. Toca no coração das que também queres."}
      </p>

      <div className="day18__progress" aria-label={`${done} de ${total}`}>
        <div className="day18__bar">
          <span className="day18__fill" style={{ width: `${percent}%` }} />
        </div>
        <span className="day18__count">
          {done} de {total}
        </span>
      </div>

      <ul className="day18__list">
        {all.map((item) => {
          const isDone = checked.includes(item.id);

          return (
            <li
              key={item.id}
              className={`day18__item${isDone ? " day18__item--done" : ""}`}
            >
              <button
                type="button"
                className="day18__heart"
                onClick={() => toggle(item.id)}
                aria-pressed={isDone}
                aria-label={isDone ? "Desmarcar" : "Marcar como combinado"}
              >
                {isDone ? "♥" : "♡"}
              </button>

              <span className="day18__text">{item.text}</span>

              {item.custom && (
                <button
                  type="button"
                  className="day18__remove"
                  onClick={() => removeCustom(item.id)}
                  aria-label="Remover"
                >
                  ×
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <form className="day18__form" onSubmit={addCustom}>
        <label className="day18__form-label" htmlFor="day18-draft">
          E tu, o que queres viver comigo?
        </label>

        <div className="day18__form-row">
          <input
            id="day18-draft"
            className="day18__input"
            type="text"
            value={draft}
            maxLength={90}
            placeholder="Escreve aqui a tua ideia"
            onChange={(event) => setDraft(event.target.value)}
          />

          <button
            type="submit"
            className="day18__add"
            disabled={!draft.trim()}
          >
            Juntar
          </button>
        </div>
      </form>
    </div>
  );
}