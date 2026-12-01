import { useEffect, useState } from "react";

const YEAR = 2026;
const MONTH = 11; // dezembro (janeiro = 0)

// Durante o desenvolvimento (npm run dev) tudo fica aberto para testares.
const UNLOCK_ALL = import.meta.env.DEV;

function isUnlocked(day) {
  if (UNLOCK_ALL) return true;
  return new Date() >= new Date(YEAR, MONTH, day, 0, 0, 0);
}

function GiftRibbon() {
  return (
    <span className="gift-decoration" aria-hidden="true">
      <span className="gift-ribbon gift-ribbon--vertical" />
      <span className="gift-ribbon gift-ribbon--horizontal" />

      <span className="gift-bow">
        <span className="gift-bow__loop gift-bow__loop--left" />
        <span className="gift-bow__loop gift-bow__loop--right" />
        <span className="gift-bow__knot" />
      </span>
    </span>
  );
}

export default function CalendarDay({
  day,
  color,
  pattern,
  gift,
  onOpen,
}) {
  const [unlocked, setUnlocked] = useState(() => isUnlocked(day));
  const [shaking, setShaking] = useState(false);

  // Se ela deixar a página aberta, desbloqueia sozinho à meia-noite.
  useEffect(() => {
    if (unlocked) return undefined;

    const timer = setInterval(() => {
      if (isUnlocked(day)) setUnlocked(true);
    }, 30000);

    return () => clearInterval(timer);
  }, [day, unlocked]);

  const classes = [
    "calendar-day",
    `calendar-day--${color}`,
    `calendar-day--${pattern}`,
    gift ? "calendar-day--gift" : "",
    unlocked ? "" : "calendar-day--locked",
    shaking ? "calendar-day--shake" : "",
  ]
    .filter(Boolean)
    .join(" ");

  function handleClick() {
    if (!isUnlocked(day)) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    onOpen(day);
  }

  return (
    <button
      type="button"
      className={classes}
      style={{ gridArea: `day${day}` }}
      onClick={handleClick}
      aria-disabled={!unlocked}
      aria-label={
        unlocked
          ? `Abrir surpresa do dia ${day} de dezembro`
          : `Dia ${day} de dezembro, disponível só nesse dia`
      }
      aria-haspopup="dialog"
    >
      <span className="calendar-day__sparkle" aria-hidden="true">
        ✦
      </span>

      {gift && <GiftRibbon />}

      <span className="calendar-day__number">{day}</span>

      {!unlocked && (
        <span className="calendar-day__lock" aria-hidden="true">
          🔒
        </span>
      )}

      {day === 25 && (
        <span className="calendar-day__message">
          Feliz Natal, meu amor
        </span>
      )}
    </button>
  );
}