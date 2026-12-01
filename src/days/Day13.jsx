import "./Day13.css";

const books = [
  {
    title: "Maybe You Should Talk to Someone",
    cover: "/day-13/Maybe_You_Should_Talk_to_Someone.jpg",
    file: "/day-13/Maybe_You_Should_Talk_to_Someone_-_Lori_Gottlieb.epub",
  },
  {
    title: "Shield of Sparrows",
    cover: "/day-13/Shield_of_sparrows.jpeg",
    file: "/day-13/Shield_of_sparrows_-_Devney_Perry.epub",
  },
  {
    title: "Starside",
    cover: "/day-13/Starside_.jpg",
    file: "/day-13/Starside_-_Alex_Aster.epub",
  },
  {
    title: "The Social Animal",
    cover: "/day-13/The_Social_Animal_.jpg",
    file: "/day-13/The_Social_Animal_-_Elliot_Aronson.epub",
  },
];

/* ---------- Decoração do ramo ---------- */

const PIVOT = { x: 190, y: 320 };
const STEM_START = { x: 190, y: 335 };

const COLORS = ["#f4a6c6", "#e98ab3", "#fbd0e0", "#c9a6e8", "#fff0f5", "#f7b7a3"];
const FLOWER_ANGLES = [-56, -42, -28, -14, 0, 14, 28, 42, 56];
const FLOWER_RADII = [184, 202, 190, 206, 194, 206, 190, 202, 184];

const flowers = FLOWER_ANGLES.map((angle, index) => {
  const radians = (angle * Math.PI) / 180;
  const radius = FLOWER_RADII[index];

  return {
    x: PIVOT.x + radius * Math.sin(radians),
    y: PIVOT.y - radius * Math.cos(radians),
    angle,
    color: COLORS[index % COLORS.length],
    scale: 1.05 + (index % 3) * 0.12,
  };
});

const dots = Array.from({ length: 12 }, (_, index) => {
  const radians = ((-60 + index * 10.9) * Math.PI) / 180;
  const radius = 172 + (index % 3) * 14;

  return {
    x: PIVOT.x + radius * Math.sin(radians),
    y: PIVOT.y - radius * Math.cos(radians),
  };
});

function stemControl(flower) {
  return {
    x: STEM_START.x + (flower.x - STEM_START.x) * 0.35,
    y: STEM_START.y - (STEM_START.y - flower.y) * 0.6,
  };
}

function stemPoint(flower, t) {
  const control = stemControl(flower);
  const inverse = 1 - t;

  return {
    x:
      inverse * inverse * STEM_START.x +
      2 * inverse * t * control.x +
      t * t * flower.x,
    y:
      inverse * inverse * STEM_START.y +
      2 * inverse * t * control.y +
      t * t * flower.y,
  };
}

function Flower({ x, y, scale = 1, rotate = 0, color, center = "#ffd36e" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((petal) => (
        <ellipse
          key={petal}
          cx="0"
          cy="-11"
          rx="7.5"
          ry="12"
          fill={color}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="0.8"
          transform={`rotate(${petal})`}
        />
      ))}
      <circle r="6" fill={center} />
    </g>
  );
}

function Leaf({ x, y, angle, scale = 1, color = "#7fb88a" }) {
  return (
    <path
      d="M0 0 C 8 -8, 8 -22, 0 -30 C -8 -22, -8 -8, 0 0 Z"
      fill={color}
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
    />
  );
}

export default function Day13() {
  const count = books.length;
  const step = count > 1 ? Math.min(20, 100 / (count - 1)) : 0;

  return (
    <div className="day13">
      <p className="day13__intro">
        Um ramo de livros para ti. Toca numa capa para descarregares o livro.
      </p>

      <div className="day13__bouquet">
        {/* Camada de trás: caules, folhas e flores */}
        <svg
          className="day13__layer day13__layer--back"
          viewBox="0 0 380 400"
          aria-hidden="true"
        >
          {flowers.map((flower, index) => {
            const control = stemControl(flower);

            return (
              <path
                key={`stem-${index}`}
                d={`M${STEM_START.x} ${STEM_START.y} Q ${control.x} ${control.y} ${flower.x} ${flower.y}`}
                fill="none"
                stroke="#6fa57a"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}

          {flowers.map((flower, index) => {
            const point = stemPoint(flower, 0.55);
            const side = index % 2 === 0 ? 1 : -1;

            return (
              <Leaf
                key={`leaf-${index}`}
                x={point.x}
                y={point.y}
                angle={flower.angle + side * 55}
                scale={0.9}
              />
            );
          })}

          {dots.map((dot, index) => (
            <circle
              key={`dot-${index}`}
              cx={dot.x}
              cy={dot.y}
              r="3"
              fill="#ffffff"
              opacity="0.9"
            />
          ))}

          {flowers.map((flower, index) => (
            <Flower
              key={`flower-${index}`}
              x={flower.x}
              y={flower.y}
              scale={flower.scale}
              rotate={flower.angle}
              color={flower.color}
            />
          ))}
        </svg>

        {/* Livros */}
        {books.map((book, index) => {
          const offset = index - (count - 1) / 2;
          const angle = offset * step;
          const z = 10 - Math.round(Math.abs(offset));

          return (
            <a
              key={book.file}
              className="day13__book"
              href={book.file}
              download={book.file.split("/").pop()}
              title={`Descarregar: ${book.title}`}
              aria-label={`Descarregar ${book.title}`}
              style={{
                "--angle": `${angle}deg`,
                "--z": z,
              }}
            >
              <span className="day13__book-title">{book.title}</span>

              <img
                className="day13__book-cover"
                src={book.cover}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </a>
          );
        })}

        {/* Camada da frente: embrulho, laço, folhas e flores pequenas */}
        <svg
          className="day13__layer day13__layer--front"
          viewBox="0 0 380 400"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="day13-wrap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0b4cd" />
              <stop offset="100%" stopColor="#c9638f" />
            </linearGradient>
          </defs>

          <Leaf x={150} y={292} angle={-62} scale={1.1} color="#6fa57a" />
          <Leaf x={230} y={292} angle={62} scale={1.1} color="#6fa57a" />
          <Leaf x={166} y={288} angle={-35} scale={0.9} />
          <Leaf x={214} y={288} angle={35} scale={0.9} />

          <path
            d="M90 284 Q118 268 146 284 T202 284 T258 284 T290 284 L214 400 L166 400 Z"
            fill="url(#day13-wrap)"
          />

          <path
            d="M140 292 L178 400 M240 292 L202 400 M190 292 L190 400"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            fill="none"
          />

          <Flower x={122} y={286} scale={0.8} rotate={-20} color="#fbd0e0" />
          <Flower x={258} y={286} scale={0.8} rotate={20} color="#c9a6e8" />

          <g>
            <ellipse
              cx="166"
              cy="316"
              rx="22"
              ry="11"
              fill="#fff7fb"
              stroke="#e0a0bb"
              strokeWidth="1.2"
              transform="rotate(-18 166 316)"
            />
            <ellipse
              cx="214"
              cy="316"
              rx="22"
              ry="11"
              fill="#fff7fb"
              stroke="#e0a0bb"
              strokeWidth="1.2"
              transform="rotate(18 214 316)"
            />
            <path
              d="M186 322 L172 352 L184 346 L190 358 Z M194 322 L208 352 L196 346 L190 358 Z"
              fill="#fff7fb"
              stroke="#e0a0bb"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="190" cy="318" r="8" fill="#f4a6c6" stroke="#e0a0bb" />
          </g>
        </svg>
      </div>
    </div>
  );
}