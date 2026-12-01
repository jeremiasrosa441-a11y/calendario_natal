import { useState } from "react";
import "./Day06.css";

const questions = [
  {
    question: "Quem disse “amo-te” primeiro?",
    options: ["Eu", "Tu"],
    correct: 0,
  },
  {
    question: "Quando foi o nosso primeiro beijo?",
    options: ["25/03/26", "26/03/26", "24/03/26", "27/03/26"],
    correct: 0,
  },
  {
    question: "O que fizemos no nosso primeiro date?",
    options: ["Fomos ao cinema", "Fomos ao teatro", "Fomos jantar", "Fomos passear"],
    correct: 1,
  },
  {
    question: "Quem é mais stressado?",
    options: ["Eu", "Tu"],
    correct: 1,
  },
  {
    question: "Quem é mais shy?",
    options: ["Eu", "Tu", "Os dois", "Nenhum"],
    correct: 2,
  },
  {
    question: "Quem daria a vida por qualquer animal, dragão ou o que for que respire, desde que seja fofo?",
    options: ["Eu", "Tu", "Os dois", "Nenhum"],
    correct: 1,
  },
];

export default function Day06() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const question = questions[current];
  const isLast = current === questions.length - 1;

  function choose(index) {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (isLast) {
      setFinished(true);
      return;
    }

    setCurrent((c) => c + 1);
    setSelected(null);
  }

  function restart() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="day06">
        <div className="day06__result">
          <p className="day06__result-label">O teu resultado</p>
          <p className="day06__result-score">
            {score} / {questions.length}
          </p>
          <p className="day06__result-text">
            {score === questions.length
              ? "Perfeito. Conheces-me melhor do que eu próprio."
              : score >= questions.length / 2
              ? "Perfeito. Conheces-me melhor do que eu próprio."
              : "Perfeito. Conheces-me melhor do que eu próprio."}
          </p>
          <button type="button" className="day06__restart" onClick={restart}>
            Jogar outra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="day06">
      <div className="day06__card">
        <p className="day06__counter">
          Pergunta {current + 1} de {questions.length}
        </p>

        <h3 className="day06__question">{question.question}</h3>

        <div className="day06__options">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correct;
            const isChosen = index === selected;

            let className = "day06__option";

            if (selected !== null) {
              if (isCorrect) className += " day06__option--correct";
              else if (isChosen) className += " day06__option--wrong";
            }

            return (
              <button
                key={option}
                type="button"
                className={className}
                onClick={() => choose(index)}
                disabled={selected !== null}
              >
                {option}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <button type="button" className="day06__next" onClick={next}>
            {isLast ? "Ver resultado" : "Próxima"}
          </button>
        )}
      </div>
    </div>
  );
}