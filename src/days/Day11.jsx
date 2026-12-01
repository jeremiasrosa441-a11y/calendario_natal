import { useState } from "react";
import "./Day11.css";

const statements = [
  {
    text: "Fui eu que dei o primeiro beijo.",
    answer: false,
  },
  {
    text: "Eu amo-te mais.",
    answer: true,
  },
  {
    text: "O dia em que nos conhecemos foi um dia soalheiro.",
    answer: true,
  },
  {
    text: "Sempre te achei linda e senti-me atraído por ti.",
    answer: true,
  },
  {
    text: "Mesmo sem querer admitir, sempre estive um bocado caidinho por ti.",
    answer: true,
  },
  {
    text: "A minha comida favorita é a milanesa à napolitana.",
    answer: false,
    note: "A minha comida favorita és tu. ♡",
  },
];

export default function Day11() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [finished, setFinished] = useState(false);

  const statement = statements[current];
  const isLast = current === statements.length - 1;
  const answered = chosen !== null;
  const isCorrect = answered && chosen === statement.answer;

  function choose(value) {
    if (answered) return;

    setChosen(value);

    if (value === statement.answer) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (isLast) {
      setFinished(true);
      return;
    }

    setCurrent((c) => c + 1);
    setChosen(null);
  }

  function restart() {
    setCurrent(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="day11">
        <div className="day11__card day11__card--result">
          <p className="day11__counter">O teu resultado</p>
          <p className="day11__score">
            {score} / {statements.length}
          </p>
          <p className="day11__result-text">
            {score === statements.length
              ? "Não falhaste nenhuma. Conheces-me e conheces a nossa história."
              : score >= statements.length / 2
              ? "Quase tudo certo. Já sabes bastante sobre nós."
              : "Há muito para recordarmos juntos, e eu gosto de o fazer contigo."}
          </p>
          <button type="button" className="day11__restart" onClick={restart}>
            Jogar outra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="day11">
      <div className="day11__card">
        <p className="day11__counter">
          {current + 1} de {statements.length}
        </p>

        <h3 className="day11__statement">{statement.text}</h3>

        <div className="day11__buttons">
          <button
            type="button"
            className={`day11__choice ${
              answered && statement.answer === true
                ? "day11__choice--correct"
                : ""
            } ${
              answered && chosen === true && statement.answer !== true
                ? "day11__choice--wrong"
                : ""
            }`}
            onClick={() => choose(true)}
            disabled={answered}
          >
            Verdadeiro
          </button>

          <button
            type="button"
            className={`day11__choice ${
              answered && statement.answer === false
                ? "day11__choice--correct"
                : ""
            } ${
              answered && chosen === false && statement.answer !== false
                ? "day11__choice--wrong"
                : ""
            }`}
            onClick={() => choose(false)}
            disabled={answered}
          >
            Falso
          </button>
        </div>

        {answered && (
          <div className="day11__feedback">
            <p className="day11__verdict">
              {isCorrect ? "Certo!" : "Não era bem assim."}{" "}
              Era {statement.answer ? "verdadeiro" : "falso"}.
            </p>

            {statement.note && (
              <p className="day11__note">{statement.note}</p>
            )}

            <button type="button" className="day11__next" onClick={next}>
              {isLast ? "Ver resultado" : "Próxima"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}