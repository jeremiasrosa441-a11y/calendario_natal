import { useRef, useState } from "react";

import CalendarDay from "./components/CalendarDay";
import DayModal from "./components/DayModal";
import WalkingDog from "./components/WalkingDog";
import WalkingCat from "./components/WalkingCat";

import "./App.css";

const calendarDays = [
  { day: 1, color: "plum", pattern: "stars" },
  { day: 2, color: "cream", pattern: "dots" },
  { day: 3, color: "rose", pattern: "plain", gift: true },
  { day: 4, color: "lavender", pattern: "stripes" },
  { day: 5, color: "berry", pattern: "dots" },
  { day: 6, color: "rose", pattern: "stripes" },
  { day: 7, color: "lavender", pattern: "plain", gift: true },
  { day: 8, color: "plum", pattern: "dots" },
  { day: 9, color: "cream", pattern: "stars" },
  { day: 10, color: "berry", pattern: "plain", gift: true },
  { day: 11, color: "plum", pattern: "stars" },
  { day: 12, color: "cream", pattern: "plain" },
  { day: 13, color: "berry", pattern: "stripes" },
  { day: 14, color: "lavender", pattern: "dots" },
  { day: 15, color: "rose", pattern: "stars" },
  { day: 16, color: "cream", pattern: "plain", gift: true },
  { day: 17, color: "berry", pattern: "dots" },
  { day: 18, color: "lavender", pattern: "stars" },
  { day: 19, color: "cream", pattern: "dots" },
  { day: 20, color: "rose", pattern: "plain", gift: true },
  { day: 21, color: "berry", pattern: "stripes" },
  { day: 22, color: "lavender", pattern: "plain", gift: true },
  { day: 23, color: "plum", pattern: "dots" },
  { day: 24, color: "rose", pattern: "stars" },
  { day: 25, color: "plum", pattern: "stars" },
];

export default function App() {
  const headerRef = useRef(null);
  const calendarRef = useRef(null);

  const [selectedDay, setSelectedDay] = useState(null);
  const [petsHidden, setPetsHidden] = useState(false);

  function openDay(day) {
    setSelectedDay(day);
  }

  function closeDay() {
    setSelectedDay(null);
  }

  return (
    <main className="christmas-page">
      <div className="calendar-wrapper">
        <header
          ref={headerRef}
          className="calendar-header"
        >
          <div className="header-eyebrow">
            <span aria-hidden="true">✦</span>
            <span>De mim, para ti</span>
            <span aria-hidden="true">✦</span>
          </div>

          <h1>Calendário de Natal</h1>

          <p className="calendar-name">Sónia</p>

          <div
            className="header-divider"
            aria-hidden="true"
          >
            <span />
            <span>♡</span>
            <span />
          </div>

          <p className="calendar-description">
            25 dias, 25 pequenos motivos para te fazer sorrir.
          </p>
        </header>

        <section
          ref={calendarRef}
          className="calendar-panel"
          aria-label="Calendário de dezembro"
        >
          <div className="calendar-grid">
            {calendarDays.map((day) => (
              <CalendarDay
                key={day.day}
                {...day}
                onOpen={openDay}
              />
            ))}
          </div>
        </section>

        <footer className="calendar-footer">
          Feito com amor, só para ti.
        </footer>
      </div>

      <WalkingDog
        headerRef={headerRef}
        calendarRef={calendarRef}
        hidden={petsHidden}
      />

      <WalkingCat
        headerRef={headerRef}
        calendarRef={calendarRef}
        hidden={petsHidden}
      />

      <button
        type="button"
        className="pets-toggle"
        onClick={() => setPetsHidden((previous) => !previous)}
        aria-pressed={petsHidden}
      >
        {petsHidden ? "Mostrar animais" : "Esconder animais"}
      </button>

      <DayModal
        day={selectedDay}
        onClose={closeDay}
      />
    </main>
  );
}