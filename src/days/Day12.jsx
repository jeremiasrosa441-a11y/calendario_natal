import "./Day12.css";

const IMAGE = "/day-12/ceu.png";
const CAPTION = "O céu daquele dia";
const DATE = ""; // por exemplo "25 de março de 2026". Deixa vazio para não aparecer.

export default function Day12() {
  return (
    <div className="day12">
      <figure className="day12__frame">
        <img
          className="day12__image"
          src={IMAGE}
          alt={CAPTION}
        />

        <figcaption className="day12__caption">
          <span className="day12__caption-text">{CAPTION}</span>
          {DATE && <span className="day12__date">{DATE}</span>}
        </figcaption>
      </figure>
    </div>
  );
}