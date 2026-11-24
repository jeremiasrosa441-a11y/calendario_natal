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
  const classes = [
    "calendar-day",
    `calendar-day--${color}`,
    `calendar-day--${pattern}`,
    gift ? "calendar-day--gift" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      style={{ gridArea: `day${day}` }}
      onClick={() => onOpen(day)}
      aria-label={`Abrir surpresa do dia ${day} de dezembro`}
      aria-haspopup="dialog"
    >
      <span className="calendar-day__sparkle" aria-hidden="true">
        ✦
      </span>

      {gift && <GiftRibbon />}

      <span className="calendar-day__number">{day}</span>

      {day === 25 && (
        <span className="calendar-day__message">
          Feliz Natal, meu amor
        </span>
      )}
    </button>
  );
}