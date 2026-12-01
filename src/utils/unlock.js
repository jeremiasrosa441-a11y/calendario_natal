import {
  LOCK_BY_DATE,
  CALENDAR_YEAR,
  CALENDAR_MONTH,
  FAKE_TODAY,
} from "../config";

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

function getToday() {
  if (FAKE_TODAY) {
    const [year, month, day] = FAKE_TODAY.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date();
}

// O dia N abre à meia-noite (hora local) do dia N
export function isDayUnlocked(day) {
  if (!LOCK_BY_DATE) return true;

  const opensAt = new Date(CALENDAR_YEAR, CALENDAR_MONTH - 1, day);

  return getToday() >= opensAt;
}

export function getUnlockLabel(day) {
  return `Abre a ${day} de ${MONTHS[CALENDAR_MONTH - 1]}`;
}