import { useEffect, useRef, useState } from "react";
import "./WalkingCat.css";

function PixelCat() {
  return (
    <svg
      className="pixel-cat"
      viewBox="0 0 96 48"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <ellipse
        cx="48"
        cy="44"
        rx="27"
        ry="3"
        fill="#1e102a"
        opacity="0.18"
      />

      <g className="pixel-cat__legs-back" fill="#a9aeb9">
        <rect x="25" y="32" width="7" height="10" />
        <rect x="24" y="40" width="10" height="3" />

        <rect x="55" y="32" width="7" height="10" />
        <rect x="54" y="40" width="10" height="3" />
      </g>

      <g className="pixel-cat__body">
        <g className="pixel-cat__tail">
          <rect x="11" y="27" width="12" height="6" fill="#c6cad2" />
          <rect x="7" y="14" width="6" height="15" fill="#c6cad2" />
          <rect x="9" y="9" width="6" height="7" fill="#9fa4af" />
        </g>

        <rect x="19" y="21" width="52" height="17" fill="#d3d6dc" />
        <rect x="23" y="17" width="44" height="23" fill="#d3d6dc" />
        <rect x="26" y="18" width="38" height="4" fill="#e7e9ed" />
        <rect x="25" y="35" width="40" height="5" fill="#b5b9c3" />

        <rect x="32" y="18" width="3" height="8" fill="#b5b9c3" />
        <rect x="42" y="18" width="3" height="10" fill="#b5b9c3" />
        <rect x="52" y="18" width="3" height="8" fill="#b5b9c3" />

        <rect x="65" y="3" width="6" height="9" fill="#d3d6dc" />
        <rect x="67" y="5" width="2" height="5" fill="#eaa9bd" />

        <rect x="80" y="3" width="6" height="9" fill="#d3d6dc" />
        <rect x="81" y="5" width="2" height="5" fill="#eaa9bd" />

        <rect x="63" y="10" width="25" height="21" fill="#dcdee3" />
        <rect x="65" y="8" width="21" height="4" fill="#dcdee3" />
        <rect x="66" y="12" width="19" height="3" fill="#eef0f3" />

        <g className="pixel-cat__eyes-open">
          <rect x="69" y="16" width="3" height="5" fill="#2e2a38" />
          <rect x="70" y="16" width="1" height="1" fill="#ffffff" />

          <rect x="79" y="16" width="3" height="5" fill="#2e2a38" />
          <rect x="80" y="16" width="1" height="1" fill="#ffffff" />
        </g>

        <g className="pixel-cat__eyes-closed">
          <path
            d="M68 19H70V20H72V19H74"
            fill="none"
            stroke="#2e2a38"
            strokeWidth="1.5"
          />
          <path
            d="M78 19H80V20H82V19H84"
            fill="none"
            stroke="#2e2a38"
            strokeWidth="1.5"
          />
        </g>

        <rect x="74" y="22" width="4" height="3" fill="#e5a0b6" />

        <path
          className="pixel-cat__mouth-normal"
          d="M76 25V27M72 27H76M76 27H80"
          fill="none"
          stroke="#8f7f8c"
          strokeWidth="1"
        />

        <path
          className="pixel-cat__smile"
          d="M71 25V27H74V28H78V27H81V25"
          fill="none"
          stroke="#8f7f8c"
          strokeWidth="1.5"
        />

        <rect
          className="pixel-cat__blush"
          x="65"
          y="23"
          width="5"
          height="3"
          fill="#efb1c1"
        />
        <rect
          className="pixel-cat__blush"
          x="82"
          y="23"
          width="5"
          height="3"
          fill="#efb1c1"
        />

        <g stroke="#a6a9b3" strokeWidth="1">
          <path d="M62 23H67" />
          <path d="M62 26H67" />
          <path d="M85 23H91" />
          <path d="M85 26H91" />
        </g>

        <rect x="65" y="30" width="22" height="3" fill="#bf789f" />
        <rect x="74" y="32" width="4" height="4" fill="#f4d493" />
      </g>

      <g className="pixel-cat__legs-front" fill="#dfe1e6">
        <rect x="20" y="33" width="7" height="9" />
        <rect x="19" y="40" width="10" height="3" />

        <rect x="61" y="32" width="7" height="10" />
        <rect x="60" y="40" width="10" height="3" />
      </g>
    </svg>
  );
}

function PixelHeart({ index }) {
  return (
    <svg
      className={`cat-heart cat-heart--${index}`}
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

export default function WalkingCat({
  headerRef,
  calendarRef,
  hidden,
}) {
  const catRef = useRef(null);
  const happyUntilRef = useRef(0);
  const reactionTimerRef = useRef(null);

  const [happy, setHappy] = useState(false);
  const [reactionId, setReactionId] = useState(0);

  function petCat() {
    happyUntilRef.current = performance.now() + 2400;

    setHappy(true);
    setReactionId((previous) => previous + 1);

    window.clearTimeout(reactionTimerRef.current);

    reactionTimerRef.current = window.setTimeout(() => {
      setHappy(false);
      happyUntilRef.current = 0;
    }, 2400);
  }

  useEffect(() => {
    return () => {
      window.clearTimeout(reactionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const cat = catRef.current;

    if (!cat || hidden) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId;
    let lastTime = null;
    let pauseUntil = 0;
    let nextTurn = 0;
    let angle = Math.random() * Math.PI * 2;
    let facing = -1;
    let placed = false;
    let wasHappy = false;

    const position = {
      x: 0,
      y: 0,
    };

    function getScene() {
      const width = cat.offsetWidth;
      const height = cat.offsetHeight;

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
        minX: window.innerWidth / 2,
        maxX: window.innerWidth - width - 8,
        maxY: window.innerHeight - height - 8,
        obstacles,
      };
    }

    function isFree(x, y, scene) {
      if (
        x < scene.minX ||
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
        for (let x = scene.maxX; x >= scene.minX; x -= 12) {
          if (isFree(x, y, scene)) {
            return { x, y };
          }
        }
      }

      return null;
    }

    function paint() {
      cat.style.transform =
        `translate3d(${position.x}px, ${position.y}px, 0)`;

      cat.style.setProperty("--cat-facing", facing);
    }

    function animate(time) {
      const delta =
        lastTime === null
          ? 0
          : Math.min((time - lastTime) / 1000, 0.04);

      lastTime = time;

      const scene = getScene();

      if (!placed || !isFree(position.x, position.y, scene)) {
        const freePosition = findFreePosition(scene);

        if (!freePosition) {
          cat.style.visibility = "hidden";
          cat.dataset.walking = "false";
          placed = false;

          frameId = requestAnimationFrame(animate);
          return;
        }

        position.x = freePosition.x;
        position.y = freePosition.y;
        placed = true;
      }

      cat.style.visibility = "visible";

      const isHappy = time < happyUntilRef.current;

      if (wasHappy && !isHappy) {
        pauseUntil = 0;
        nextTurn = time + 1800;
      }

      wasHappy = isHappy;

      if (
        motionPreference.matches ||
        isHappy ||
        time < pauseUntil
      ) {
        cat.dataset.walking = "false";
        paint();

        frameId = requestAnimationFrame(animate);
        return;
      }

      if (time > nextTurn) {
        angle += (Math.random() - 0.5) * 1.4;
        nextTurn = time + 1800 + Math.random() * 2500;
      }

      const speed = window.innerWidth <= 600 ? 34 : 48;
      const step = speed * delta;

      let moved = false;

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

      cat.dataset.walking = moved ? "true" : "false";

      if (moved && Math.random() < delta * 0.1) {
        pauseUntil = time + 800 + Math.random() * 1600;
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
    <div className="cat-companion">
      {!hidden && (
        <button
          ref={catRef}
          type="button"
          className="cat-companion__pet"
          data-walking="false"
          data-happy={happy}
          onClick={petCat}
          aria-label="Fazer uma festinha ao gato"
        >
          <span className="cat-companion__direction">
            <PixelCat />
          </span>

          {happy && (
            <span
              key={reactionId}
              className="cat-companion__hearts"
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