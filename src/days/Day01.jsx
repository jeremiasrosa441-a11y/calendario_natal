import { useEffect, useRef, useState } from "react";
import "./Day01.css";

const STORAGE_KEY = "natal-contract-day01";

const PARTY_ONE = "O TEU NOME AQUI";
const PARTY_TWO = "Sónia";

const clauses = [
  {
    title: "Do Amor Perpétuo",
    text: "A Segunda Outorgante compromete-se a amar o Primeiro Outorgante para sempre, sem prazo de validade, sem período experimental e sem direito a devolução.",
  },
  {
    title: "Da Obrigação de Abrir Prendas",
    text: "A Segunda Outorgante obriga-se a abrir e ver todas as prendas até ao dia 25 de dezembro de 2026, inclusive, sob pena de curiosidade incontrolável.",
  },
  {
    title: "Da Proibição de Crítica",
    text: "É expressamente proibido criticar, comentar negativamente ou levantar a sobrancelha a qualquer prenda. Reclamações só são aceites sob a forma de beijo.",
  },
  {
    title: "Do Abraço Mínimo Diário",
    text: "A Segunda Outorgante concede ao Primeiro Outorgante um mínimo de três (3) abraços por dia, acumuláveis, transmissíveis e não reembolsáveis.(no caso de nao conseguir vai ter uma pena de mais 2 abracos por cada dia que passe)",
  },
  {
    title: "Do Cobertor",
    text: "O cobertor é um bem comum. A sua partilha deve ser equitativa, salvo se estiver muito frio, caso em que a Segunda Outorgante tem prioridade de 70/30.",
  },
  {
    title: "Das Sanções",
    text: "O incumprimento de qualquer cláusula será punido com dez (10) beijos, acrescidos de juros de mora de um (1) abraço por dia de atraso.",
  },

  {
    title: "Da Validade",
    text: "Este contrato entra em vigor no momento da assinatura, é válido por tempo indeterminado e renova-se automaticamente todos os dias.",
  },
];

function loadSigned() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Day01() {
  const [signed, setSigned] = useState(loadSigned);
  const [checked, setChecked] = useState(() => clauses.map(() => false));
  const [hasDrawn, setHasDrawn] = useState(false);

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);

  const allChecked = checked.every(Boolean);
  const canSign = allChecked && hasDrawn;

  useEffect(() => {
    if (signed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#2b2b6b";
  }, [signed]);

  function getPoint(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    };
  }

  function handlePointerDown(event) {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPoint(event);

    canvas.setPointerCapture(event.pointerId);
    drawingRef.current = true;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();

    setHasDrawn(true);
  }

  function handlePointerMove(event) {
    if (!drawingRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPoint(event);

    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function handlePointerUp() {
    drawingRef.current = false;
  }

  function clearSignature() {
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  }

  function toggleClause(index) {
    setChecked((current) =>
      current.map((value, i) => (i === index ? !value : value))
    );
  }

  function signContract() {
    if (!canSign) return;

    const result = {
      signature: canvasRef.current.toDataURL("image/png"),
      date: new Date().toLocaleDateString("pt-PT", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    setSigned(result);
  }

  function resetContract() {
    localStorage.removeItem(STORAGE_KEY);
    setSigned(null);
    setChecked(clauses.map(() => false));
    setHasDrawn(false);
  }

  return (
    <div className="day01">
      <article className="day01__paper">
        <header className="day01__header">
          <p className="day01__eyebrow">Documento oficial n.º 0001/2026</p>
          <h2 className="day01__title">Contrato de Amor e Outras Obrigações</h2>
          <p className="day01__subtitle">
            Celebrado entre <strong>{PARTY_ONE}</strong>, doravante «Primeiro
            Outorgante», e <strong>{PARTY_TWO}</strong>, doravante «Segunda
            Outorgante», que entre si acordam o seguinte:
          </p>
        </header>

        <ol className="day01__clauses">
          {clauses.map((clause, index) => (
            <li key={clause.title} className="day01__clause">
              <label className="day01__label">
                <input
                  type="checkbox"
                  className="day01__checkbox"
                  checked={signed ? true : checked[index]}
                  disabled={Boolean(signed)}
                  onChange={() => toggleClause(index)}
                />

                <span className="day01__clause-body">
                  <span className="day01__clause-title">
                    Cláusula {index + 1}.ª — {clause.title}
                  </span>
                  <span className="day01__clause-text">{clause.text}</span>
                </span>
              </label>
            </li>
          ))}
        </ol>

        <p className="day01__fine-print">
          Ao assinar, a Segunda Outorgante declara que leu, compreendeu e aceita
          todas as cláusulas, que não foi coagida (a não ser por fofura) e que
          o Primeiro Outorgante é, de facto, o melhor namorado do mundo.
        </p>

        <section className="day01__signature-area">
          <p className="day01__signature-label">Assinatura da Segunda Outorgante</p>

          {signed ? (
            <div className="day01__signed">
              <img
                className="day01__signature-image"
                src={signed.signature}
                alt="Assinatura"
              />
              <p className="day01__date">Assinado a {signed.date}</p>
              <div className="day01__stamp" aria-hidden="true">
                ACEITE
                <small>com amor</small>
              </div>
            </div>
          ) : (
            <>
              <canvas
                ref={canvasRef}
                className="day01__canvas"
                width="600"
                height="180"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />

              <div className="day01__actions">
                <button
                  type="button"
                  className="day01__button day01__button--ghost"
                  onClick={clearSignature}
                >
                  Limpar
                </button>

                <button
                  type="button"
                  className="day01__button"
                  onClick={signContract}
                  disabled={!canSign}
                >
                  Assinar contrato
                </button>
              </div>

              {!canSign && (
                <p className="day01__hint">
                  Aceita todas as cláusulas e assina no quadrado para validar o
                  contrato.
                </p>
              )}
            </>
          )}
        </section>

        {signed && (
          <p className="day01__thanks">
            Contrato em vigor. Já não há volta a dar, meu amor. ♡
          </p>
        )}

        {signed && import.meta.env.DEV && (
          <button
            type="button"
            className="day01__button day01__button--ghost"
            onClick={resetContract}
          >
            Repor contrato (só em desenvolvimento)
          </button>
        )}
      </article>
    </div>
  );
}