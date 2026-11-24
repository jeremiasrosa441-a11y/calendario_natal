import { useEffect, useRef, useState } from "react";
import "./WalkingDog.css";

function PixelDog() {
  return (
    <svg
      className="pixel-dog"
      viewBox="0 0 96 48"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Sombra */}
      <ellipse
        cx="48"
        cy="44"
        rx="33"
        ry="3"
        fill="#1e102a"
        opacity="0.18"
      />

      {/* Patas de trás */}
      <g className="pixel-dog__legs-back" fill="#68391f">
        <rect x="24" y="31" width="6" height="11" />
        <rect x="23" y="40" width="9" height="3" />

        <rect x="61" y="31" width="6" height="11" />
        <rect x="60" y="40" width="9" height="3" />
      </g>

      <g className="pixel-dog__body">
        {/* Cauda */}
        <g className="pixel-dog__tail" fill="#9d572b">
          <rect x="8" y="23" width="11" height="5" />
          <rect x="5" y="17" width="5" height="9" />
          <rect x="3" y="13" width="4" height="6" />
        </g>

        {/* Corpo comprido */}
        <rect x="17" y="22" width="54" height="14" fill="#a96030" />
        <rect x="22" y="19" width="42" height="20" fill="#a96030" />
        <rect x="24" y="20" width="36" height="4" fill="#c17a40" />
        <rect x="23" y="34" width="41" height="5" fill="#874522" />

        {/* Pescoço e cabeça */}
        <rect x="64" y="13" width="13" height="22" fill="#a96030" />
        <rect x="68" y="8" width="17" height="19" fill="#b96c35" />
        <rect x="72" y="6" width="10" height="4" fill="#b96c35" />

        {/* Focinho */}
        <rect x="80" y="16" width="12" height="9" fill="#c17a40" />
        <rect x="89" y="15" width="5" height="6" fill="#30202a" />

        {/* Olho aberto */}
        <g className="pixel-dog__eye-open">
          <rect x="79" y="11" width="3" height="4" fill="#251a22" />
          <rect x="80" y="11" width="1" height="1" fill="#fff4df" />
        </g>

        {/* Olho fechado */}
        <path
          className="pixel-dog__eye-closed"
          d="M78 13H80V14H82V13H84"
          fill="none"
          stroke="#251a22"
          strokeWidth="1.5"
        />

        {/* Boca normal */}
        <rect
          className="pixel-dog__mouth-normal"
          x="83"
          y="24"
          width="6"
          height="2"
          fill="#68391f"
        />

        {/* Sorriso */}
        <path
          className="pixel-dog__smile"
          d="M81 22V24H83V25H86V24H88V22"
          fill="none"
          stroke="#68391f"
          strokeWidth="1.5"
        />

        {/* Bochecha */}
        <rect
          className="pixel-dog__blush"
          x="78"
          y="18"
          width="5"
          height="3"
          fill="#e39b9d"
        />

        {/* Orelha caída */}
        <rect x="68" y="11" width="8" height="18" fill="#713b23" />
        <rect x="69" y="28" width="6" height="4" fill="#713b23" />
        <rect x="69" y="13" width="2" height="13" fill="#874923" />

        {/* Coleira */}
        <rect x="65" y="29" width="12" height="4" fill="#bd749d" />
        <rect x="73" y="32" width="3" height="4" fill="#f4d493" />
      </g>

      {/* Patas da frente */}
      <g className="pixel-dog__legs-front" fill="#b96c35">
        <rect x="19" y="33" width="6" height="9" />
        <rect x="19" y="40" width="9" height="3" />

        <rect x="66" y="32" width="6" height="10" />
        <rect x="66" y="40" width="9" height="3" />
      </g>
    </svg>
  );
}

function PixelHeart({ index }) {
  return (
    <svg
      className={`dog-heart dog-heart--${index}`}
      viewBox="0 0 9 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M1 0H3V1H4V2H5V1H6V0H8V1H9V4H8V5H7V6H6V7H5V8H4V7H3V6H2V5H1V4H0V1H1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function WalkingDog({ headerRef, calendarRef }) {
  const dogRef = useRef(null);
  const happyUntilRef = useRef(0);
  const reactionTimerRef = useRef(null);

  const [hidden, setHidden] = useState(false);
  const [happy, setHappy] = useState(false);
  const [reactionId, setReactionId] = useState(0);

  function petDog() {
    happyUntilRef.current = performance.now() + 2400;

    setHappy(true);
    setReactionId((previous) => previous + 1);

    window.clearTimeout(reactionTimerRef.current);

    reactionTimerRef.current = window.setTimeout(() => {
      setHappy(false);
      happyUntilRef.current = 0;
    }, 2400);
  }

  function toggleDog() {
    window.clearTimeout(reactionTimerRef.current);

    happyUntilRef.current = 0;
    setHappy(false);
    setHidden((previous) => !previous);
  }

  useEffect(() => {
    return () => {
      window.clearTimeout(reactionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const dog = dogRef.current;

    if (!dog || hidden) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId;
    let lastTime = null;
    let pauseUntil = 0;
    let nextTurn = 0;
    let angle = Math.random() * Math.PI * 2;
    let facing = 1;
    let placed = false;
    let wasHappy = false;

    const position = {
      x: 0,
      y: 0,
    };

    function getScene() {
      const width = dog.offsetWidth;
      const height = dog.offsetHeight;

      const obstacles = [
        headerRef.current,
        calendarRef.current,
      ]
        .filter(Boolean)
        .map((element) => {
          const rect = element.getBoundingClientRect();

          return {
            left: rect.left - 12,
            right: rect.right + 12,
            top: rect.top - 12,
            bottom: rect.bottom + 12,
          };
        });

      return {
        width,
        height,
        maxX: window.innerWidth - width - 8,
        maxY: window.innerHeight - height - 8,
        obstacles,
      };
    }

    function isFree(x, y, scene) {
      if (
        x < 8 ||
        y < 8 ||
        x > scene.maxX ||
        y > scene.maxY
      ) {
        return false;
      }

      return !scene.obstacles.some((obstacle) => {
        return (
          x < obstacle.right &&
          x + scene.width > obstacle.left &&
          y < obstacle.bottom &&
          y + scene.height > obstacle.top
        );
      });
    }

    function findFreePosition(scene) {
      for (let y = scene.maxY; y >= 8; y -= 12) {
        for (let x = 8; x <= scene.maxX; x += 12) {
          if (isFree(x, y, scene)) {
            return { x, y };
          }
        }
      }

      return null;
    }

    function paint() {
      dog.style.transform =
        `translate3d(${position.x}px, ${position.y}px, 0)`;

      dog.style.setProperty("--dog-facing", facing);
    }

    function animate(time) {
      const delta =
        lastTime === null
          ? 0
          : Math.min((time - lastTime) / 1000, 0.04);

      lastTime = time;

      const scene = getScene();

      // Mantém o cão fora das zonas proibidas,
      // mesmo depois de fazer scroll ou mudar o tamanho da janela.
      if (!placed || !isFree(position.x, position.y, scene)) {
        const freePosition = findFreePosition(scene);

        if (!freePosition) {
          dog.style.visibility = "hidden";
          dog.dataset.walking = "false";
          placed = false;

          frameId = requestAnimationFrame(animate);
          return;
        }

        position.x = freePosition.x;
        position.y = freePosition.y;
        placed = true;
      }

      dog.style.visibility = "visible";

      const isHappy = time < happyUntilRef.current;

      // Terminada a festinha, volta a andar
      // sem ficar preso numa pausa anterior.
      if (wasHappy && !isHappy) {
        pauseUntil = 0;
        nextTurn = time + 1800;
      }

      wasHappy = isHappy;

      // O foco do botão já não impede a caminhada.
      if (
        motionPreference.matches ||
        isHappy ||
        time < pauseUntil
      ) {
        dog.dataset.walking = "false";
        paint();

        frameId = requestAnimationFrame(animate);
        return;
      }

      if (time > nextTurn) {
        angle += (Math.random() - 0.5) * 1.4;
        nextTurn = time + 1800 + Math.random() * 2500;
      }

      const speed = window.innerWidth <= 600 ? 30 : 42;
      const step = speed * delta;

      let moved = false;

      // Procura outra direção ao encontrar um obstáculo.
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const nextX = position.x + Math.cos(angle) * step;
        const nextY = position.y + Math.sin(angle) * step;

        if (isFree(nextX, nextY, scene)) {
          position.x = nextX;
          position.y = nextY;

          const horizontalDirection = Math.cos(angle);

          if (Math.abs(horizontalDirection) > 0.15) {
            facing = horizontalDirection > 0 ? 1 : -1;
          }

          moved = true;
          break;
        }

        angle = Math.random() * Math.PI * 2;
      }

      dog.dataset.walking = moved ? "true" : "false";

      // Pequenas pausas ocasionais durante o passeio.
      if (moved && Math.random() < delta * 0.12) {
        pauseUntil = time + 700 + Math.random() * 1400;
      }

      paint();
      frameId = requestAnimationFrame(animate);
    }

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [hidden, headerRef, calendarRef]);

  return (
    <div className="dog-companion">
      <button
        type="button"
        className="dog-companion__toggle"
        onClick={toggleDog}
        aria-pressed={hidden}
      >
        {hidden ? "Mostrar salsicha" : "Esconder salsicha"}
      </button>

      {!hidden && (
        <button
          ref={dogRef}
          type="button"
          className="dog-companion__pet"
          data-walking="false"
          data-happy={happy}
          onClick={petDog}
          aria-label="Fazer uma festinha ao salsicha"
        >
          <span className="dog-companion__direction">
            <PixelDog />
          </span>

          {happy && (
            <span
              key={reactionId}
              className="dog-companion__hearts"
              aria-hidden="true"
            >
              <PixelHeart index={1} />
              <PixelHeart index={2} />
              <PixelHeart index={3} />
            </span>
          )}
        </button>
      )}
    </div>
  );
}