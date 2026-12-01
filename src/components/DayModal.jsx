import { useEffect, useRef } from "react";
import { days } from "../days/index.jsx";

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

  const entry = days[day];
  const Content = entry?.Content;

  function handleOutsideClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`day-modal ${entry?.wide ? "day-modal--wide" : ""}`}
      aria-labelledby="day-modal-title"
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

        {isOpen && (
          <>
            <p className="day-modal__eyebrow">
              Uma pequena surpresa para a Sónia
            </p>

            <div className="day-modal__day">
              <span>DEZEMBRO</span>
              <strong>{day}</strong>
            </div>

            <h2 id="day-modal-title">
              {entry?.title ?? "Uma surpresa só para ti"}
            </h2>

            <div className="day-modal__divider" aria-hidden="true">
              <span />
              ♡
              <span />
            </div>

            <div className="day-modal__content">
              {Content ? (
                <Content />
              ) : (
                <p className="day-modal__message">
                  Esta surpresa ainda está a ser preparada.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}