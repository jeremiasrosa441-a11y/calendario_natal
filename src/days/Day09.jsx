import { useState } from "react";
import "./Day09.css";

const questions = [
  {
    question: "Ter primeiro...",
    a: "Um filho",
    b: "Uma filha",
  },
  {
    question: "Preferes...",
    a: "Abraços longos",
    b: "Mãos dadas",
  },
  {
    question: "Preferes receber...",
    a: "Flores",
    b: "Chocolates",
  },
  {
    question: "Preferes...",
    a: "Beijos roubados",
    b: "Abraços surpresa",
  },
  {
    question: "Passar uma semana...",
    a: "Sem telemóvel",
    b: "Sem me beijar",
  },
  {
    question: "Preferes...",
    a: "Teres de falar comigo como um bebé para sempre",
    b: "Eu falar contigo como um velho",
  },
  {
    question: "Durante uma semana...",
    a: "Eu usar a tua roupa",
    b: "Tu usares a minha roupa",
  },
];

export default function Day09() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);

  const finished = current >= questions.length;
  const question = questions[current];
  const isLast = current === questions.length - 1;

  function choose(option) {
    if (selected !== null) return;
    setSelected(option);
  }

  function next() {
    const chosenText = selected === "a" ? question.a : question.b;

    setAnswers((previous) => [
      ...previous,
      { question: question.question, answer: chosenText },
    ]);

    setSelected(null);
    setCurrent((c) => c + 1);
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
  }

  if (finished) {
    return (
      <div className="day09">
        <div className="day09__card">
          <p className="day09__counter">As tuas escolhas</p>

          <ul className="day09__summary">
            {answers.map((item, index) => (
              <li key={index}>
                <span className="day09__summary-question">
                  {item.question}
                </span>
                <span className="day09__summary-answer">{item.answer}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="day09__restart"
            onClick={restart}
          >
            Jogar outra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="day09">
      <div className="day09__card">
        <p className="day09__counter">
          {current + 1} de {questions.length}
        </p>

        <h3 className="day09__question">{question.question}</h3>

        <div className="day09__options">
          <button
            type="button"
            className={`day09__option ${
              selected === "a" ? "day09__option--selected" : ""
            } ${selected === "b" ? "day09__option--dim" : ""}`}
            onClick={() => choose("a")}
          >
            {question.a}
          </button>

          <span className="day09__or">ou</span>

          <button
            type="button"
            className={`day09__option ${
              selected === "b" ? "day09__option--selected" : ""
            } ${selected === "a" ? "day09__option--dim" : ""}`}
            onClick={() => choose("b")}
          >
            {question.b}
          </button>
        </div>

        {selected !== null && (
          <button type="button" className="day09__next" onClick={next}>
            {isLast ? "Ver as minhas escolhas" : "Próxima"}
          </button>
        )}
      </div>
    </div>
  );
}