import { useState } from "react";
import "./Day07.css";

const questions = [
  {
    question: "Qual é a minha bebida favorita?",
    options: ["Coca-Cola", "Fanta", "Sprite", "Água"],
    correct: 1,
  },
  {
    question: "Qual é o meu animal favorito?",
    options: ["Cães", "Gatos", "Focas", "Pandas"],
    correct: 2,
  },
  {
    question: "Qual é a minha banda preferida?",
    options: ["Twenty One Pilots", "Imagine Dragons", "Coldplay", "Arctic Monkeys"],
    correct: 0,
  },
  {
    question: "Quem é a minha pessoa favorita no mundo?",
    options: ["A minha mãe", "O meu melhor amigo", "Tu", "Eu próprio"],
    correct: 2,
  },
  {
    question: "Qual é a minha cor preferida?",
    options: ["Azul", "Verde", "Preto", "Roxo"],
    correct: 0,
  },
];

export default function Day07() {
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
      <div className="day07">
        <div className="day07__result">
          <p className="day07__result-label">O teu resultado</p>
          <p className="day07__result-score">
            {score} / {questions.length}
          </p>
          <p className="day07__result-text">
            {score === questions.length
              ? "Conheces-me melhor do que eu próprio. Obrigado por me conhecer tão bem."
              : score >= questions.length / 2
              ? "Conheces-me melhor do que eu próprio."
              : "Conheces-me melhor do que eu próprio."}
          </p>
          <button type="button" className="day07__restart" onClick={restart}>
            Jogar outra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="day07">
      <div className="day07__card">
        <p className="day07__counter">
          Pergunta {current + 1} de {questions.length}
        </p>

        <h3 className="day07__question">{question.question}</h3>

        <div className="day07__options">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correct;
            const isChosen = index === selected;

            let className = "day07__option";

            if (selected !== null) {
              if (isCorrect) className += " day07__option--correct";
              else if (isChosen) className += " day07__option--wrong";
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
          <button type="button" className="day07__next" onClick={next}>
            {isLast ? "Ver resultado" : "Próxima"}
          </button>
        )}
      </div>
    </div>
  );
}