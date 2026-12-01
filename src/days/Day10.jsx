import { useState } from "react";
import "./Day10.css";

const SIZE = 4;

// 16 casas. Troca pelo que quiseres.
const items = [
  "Ir ao teatro juntos",
  "Dizer “amo-te” sem razão nenhuma",
  "Falar até de madrugada",
  "Pedir desculpa com “sorry my love”",
  "Beber Fanta",
  "Ouvir Twenty One Pilots",
  "Rir sem parar por nada",
  "Ficar com saudades em 5 minutos",
  "Ver um animal fofo e gritar",
  "Mandar uma mensagem ao mesmo tempo",
  "Dar um abraço que durou demais",
  "Dizer “tá tudo bem” quando não estava",
  "Chamar-nos nomes parvos",
  "Planear uma viagem que ainda não fizemos",
  "Beijo roubado",
  "Dizer “i miss u”",
];

function buildLines() {
  const lines = [];

  for (let i = 0; i < SIZE; i++) {
    lines.push(Array.from({ length: SIZE }, (_, j) => i * SIZE + j));
    lines.push(Array.from({ length: SIZE }, (_, j) => j * SIZE + i));
  }

  lines.push(Array.from({ length: SIZE }, (_, i) => i * SIZE + i));
  lines.push(
    Array.from({ length: SIZE }, (_, i) => i * SIZE + (SIZE - 1 - i))
  );

  return lines;
}

const LINES = buildLines();

export default function Day10() {
  const [marked, setMarked] = useState(() => Array(items.length).fill(false));

  const count = marked.filter(Boolean).length;
  const completedLines = LINES.filter((line) =>
    line.every((index) => marked[index])
  ).length;
  const full = count === items.length;

  function toggle(index) {
    setMarked((previous) =>
      previous.map((value, i) => (i === index ? !value : value))
    );
  }

  function reset() {
    setMarked(Array(items.length).fill(false));
  }

  return (
    <div className="day10">
      <p className="day10__intro">
        Toca nas coisas que já vivemos juntos. Completa uma linha, uma coluna
        ou uma diagonal para fazer bingo.
      </p>

      <div
        className="day10__board"
        style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}
      >
        {items.map((item, index) => (
          <button
            key={item}
            type="button"
            className={`day10__cell ${
              marked[index] ? "day10__cell--marked" : ""
            }`}
            onClick={() => toggle(index)}
            aria-pressed={marked[index]}
          >
            <span className="day10__cell-text">{item}</span>
            {marked[index] && (
              <span className="day10__heart" aria-hidden="true">
                ♥
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="day10__info">
        <span>
          {count} / {items.length}
        </span>
        <button type="button" className="day10__reset" onClick={reset}>
          Limpar
        </button>
      </div>

      {full ? (
        <p className="day10__banner day10__banner--full">
          Cartão completo! Vivemos tudo isto, e ainda falta tanto.
        </p>
      ) : completedLines > 0 ? (
        <p className="day10__banner">
          BINGO! {completedLines}{" "}
          {completedLines === 1 ? "linha completa" : "linhas completas"}
        </p>
      ) : null}
    </div>
  );
}