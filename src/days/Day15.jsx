import { useState } from "react";
import "./Day15.css";

/* ---------- Texto do certificado (edita aqui) ---------- */

const CERTIFICATE = {
  eyebrow: "Documento oficial n.º 0015/2026",
  title: "Certificado de Amor",
  awardedTo: "Atribuído a",
  name: "Sónia Correia Merten",
  body: "Certifica-se, para todos os efeitos legais e sentimentais, que a titular acima identificada é oficialmente reconhecida como a melhor namorada do mundo, com distinção em carinho, paciência, beleza e capacidade de me fazer sorrir sempre. Este certificado é válido para sempre, em todo o território nacional.",
  issuer: "Jeremias Daniel Rivarola",
  issuerLabel: "Emitido por",
  date: "15 de dezembro de 2026",
  dateLabel: "Data de emissão",
  sealText: "APROVADO",
  fileName: "Certificado-de-Amor-Sonia.pdf",
};

/* ---------- PDF ---------- */

function drawHeart(doc, x, y, size, color) {
  const r = size / 4;

  doc.setFillColor(...color);
  doc.circle(x - r, y, r, "F");
  doc.circle(x + r, y, r, "F");
  doc.triangle(x - 2 * r, y + 0.1 * r, x + 2 * r, y + 0.1 * r, x, y + 3.2 * r, "F");
}

async function downloadPdf() {
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  const W = 297;
  const H = 210;
  const cx = W / 2;

  const gold = [184, 155, 106];
  const wine = [122, 28, 60];
  const rose = [192, 71, 111];
  const ink = [58, 47, 42];
  const paper = [255, 250, 240];

  doc.setFillColor(...paper);
  doc.rect(0, 0, W, H, "F");

  doc.setDrawColor(...gold);
  doc.setLineWidth(1.4);
  doc.rect(8, 8, W - 16, H - 16);
  doc.setLineWidth(0.4);
  doc.rect(12, 12, W - 24, H - 24);

  [
    [21, 21],
    [W - 21, 21],
    [21, H - 25],
    [W - 21, H - 25],
  ].forEach(([x, y]) => drawHeart(doc, x, y, 7, rose));

  doc.setTextColor(...gold);
  doc.setFont("times", "normal");
  doc.setFontSize(11);
  doc.text(CERTIFICATE.eyebrow.toUpperCase(), cx, 32, { align: "center" });

  doc.setTextColor(...wine);
  doc.setFont("times", "bold");
  doc.setFontSize(38);
  doc.text(CERTIFICATE.title, cx, 50, { align: "center" });

  doc.setTextColor(...ink);
  doc.setFont("times", "italic");
  doc.setFontSize(15);
  doc.text(CERTIFICATE.awardedTo, cx, 68, { align: "center" });

  doc.setTextColor(...rose);
  doc.setFont("times", "bolditalic");
  doc.setFontSize(46);
  doc.text(CERTIFICATE.name, cx, 91, { align: "center" });

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.line(cx - 55, 97, cx + 55, 97);

  doc.setTextColor(...ink);
  doc.setFont("times", "normal");
  doc.setFontSize(12.5);
  const lines = doc.splitTextToSize(CERTIFICATE.body, 200);
  doc.text(lines, cx, 112, { align: "center", lineHeightFactor: 1.6 });

  doc.setFillColor(...rose);
  doc.circle(cx, 170, 14, "F");
  doc.setDrawColor(...paper);
  doc.setLineWidth(0.8);
  doc.circle(cx, 170, 11.5, "S");
  drawHeart(doc, cx, 165.5, 8, paper);
  doc.setTextColor(...paper);
  doc.setFont("times", "bold");
  doc.setFontSize(6);
  doc.text(CERTIFICATE.sealText, cx, 177, { align: "center" });

  doc.setDrawColor(...ink);
  doc.setLineWidth(0.3);
  doc.line(38, 180, 108, 180);
  doc.line(W - 108, 180, W - 38, 180);

  doc.setTextColor(...wine);
  doc.setFont("times", "bolditalic");
  doc.setFontSize(16);
  doc.text(CERTIFICATE.issuer, 73, 177, { align: "center" });
  doc.text(CERTIFICATE.date, W - 73, 177, { align: "center" });

  doc.setTextColor(...ink);
  doc.setFont("times", "normal");
  doc.setFontSize(10);
  doc.text(CERTIFICATE.issuerLabel, 73, 186, { align: "center" });
  doc.text(CERTIFICATE.dateLabel, W - 73, 186, { align: "center" });

  doc.save(CERTIFICATE.fileName);
}

/* ---------- Componente ---------- */

export default function Day15() {
  const [busy, setBusy] = useState(false);

  async function handleDownload() {
    if (busy) return;

    setBusy(true);
    try {
      await downloadPdf();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="day15">
      <article className="day15__cert" aria-label="Certificado de Amor">
        <div className="day15__frame">
          <p className="day15__eyebrow">{CERTIFICATE.eyebrow}</p>
          <h2 className="day15__title">{CERTIFICATE.title}</h2>

          <p className="day15__awarded">{CERTIFICATE.awardedTo}</p>
          <p className="day15__name">{CERTIFICATE.name}</p>

          <span className="day15__divider" aria-hidden="true">
            ♥
          </span>

          <p className="day15__body">{CERTIFICATE.body}</p>

          <div className="day15__seal" aria-hidden="true">
            <span className="day15__seal-heart">♥</span>
            <span className="day15__seal-text">{CERTIFICATE.sealText}</span>
          </div>

          <div className="day15__signatures">
            <div className="day15__signature">
              <span className="day15__signature-value">
                {CERTIFICATE.issuer}
              </span>
              <span className="day15__signature-label">
                {CERTIFICATE.issuerLabel}
              </span>
            </div>

            <div className="day15__signature">
              <span className="day15__signature-value">{CERTIFICATE.date}</span>
              <span className="day15__signature-label">
                {CERTIFICATE.dateLabel}
              </span>
            </div>
          </div>
        </div>
      </article>

      <button
        type="button"
        className="day15__button"
        onClick={handleDownload}
        disabled={busy}
      >
        {busy ? "A preparar..." : "Descarregar PDF"}
      </button>
    </div>
  );
}