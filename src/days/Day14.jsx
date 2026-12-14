import { useState } from "react";
import "./Day14.css";

const STORAGE_KEY = "natal-day14-opened";

const vouchers = [
  {
    id: "sushi",
    theme: "red",
    text: "um jantar de sushi",
    note: "Eu escolho o sítio, tu escolhes tudo o resto.",
  },
  {
    id: "massagem",
    theme: "green",
    text: "uma massagem",
    note: "Duração mínima: até te adormecer.",
  },
  {
    id: "amor",
    theme: "gold",
    text: "o meu amor a vida toda",
    note: "Tudo para ti, forever.",
  },
];

function loadOpened() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Day14() {
  const [opened, setOpened] = useState(loadOpened);

  function openGift(id) {
    if (opened.includes(id)) return;

    const next = [...opened, id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setOpened(next);
  }

  const allOpened = opened.length === vouchers.length;

  return (
    <div className="day14">
      <p className="day14__intro">
        {allOpened
          ? "Abriste tudo. Os três vales são teus. ♡"
          : "Tenho três presentes para ti. Toca numa caixinha para a abrires."}
      </p>

      <div className="day14__list">
        {vouchers.map((voucher) => {
          const isOpen = opened.includes(voucher.id);

          return (
            <div
              key={voucher.id}
              className={`day14__item day14__item--${voucher.theme}${
                isOpen ? " day14__item--open" : ""
              }`}
            >
              <button
                type="button"
                className="day14__box"
                onClick={() => openGift(voucher.id)}
                aria-expanded={isOpen}
                aria-label={
                  isOpen
                    ? `Presente aberto: vale por ${voucher.text}`
                    : "Abrir presente"
                }
              >
                <span className="day14__lid">
                  <span className="day14__bow day14__bow--left" />
                  <span className="day14__bow day14__bow--right" />
                </span>
                <span className="day14__body" />
              </button>

              <div className="day14__voucher-wrap">
                <div className="day14__voucher-clip">
                  <div className="day14__voucher">
                    <span className="day14__voucher-label">Vale por</span>
                    <strong className="day14__voucher-text">
                      {voucher.text}
                    </strong>
                    <span className="day14__voucher-note">{voucher.note}</span>
                    <span className="day14__voucher-seal" aria-hidden="true">
                      ♥
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}