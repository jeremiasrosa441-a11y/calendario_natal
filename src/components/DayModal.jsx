import { useEffect, useRef } from "react";

const surprises = {
  1: {
    title: "O início de algo bonito",
    message:
      "Este calendário é só uma pequena forma de te lembrar do quanto és especial para mim.",
  },

  2: {
    title: "O meu lugar favorito",
    message:
      "Não é um sítio. É estar contigo.",
  },

  25: {
    title: "Feliz Natal, meu amor",
    message:
      "De todas as coisas bonitas que este ano me trouxe, tu és a minha favorita. Que venham muitos mais Natais contigo.",
  },
};

export default function DayModal({ day, onClose }) {
  const dialogRef = useRef(null);
  const isOpen = day !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen) {
      if (dialog.open) {
        dialog.close();
      }

      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  const surprise = surprises[day] ?? {
    title: "Uma surpresa só para ti",
    message:
      "Aqui vamos colocar uma mensagem, uma fotografia ou um pequeno presente escolhido especialmente para ti.",
  };

  function handleOutsideClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="day-modal"
      aria-labelledby="day-modal-title"
      aria-describedby="day-modal-message"
      onClick={handleOutsideClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="day-modal__card">
        <button
          type="button"
          className="day-modal__close"
          onClick={onClose}
          aria-label="Fechar surpresa"
          autoFocus
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <p className="day-modal__eyebrow">
          Uma pequena surpresa para a Sónia
        </p>

        <div className="day-modal__day">
          <span>DEZEMBRO</span>
          <strong>{day}</strong>
        </div>

        <h2 id="day-modal-title">{surprise.title}</h2>

        <div className="day-modal__divider" aria-hidden="true">
          <span />
          ♡
          <span />
        </div>

        <p id="day-modal-message" className="day-modal__message">
          {surprise.message}
        </p>

        <p className="day-modal__signature">
          Com amor, de mim para ti.
        </p>
      </div>
    </dialog>
  );
}