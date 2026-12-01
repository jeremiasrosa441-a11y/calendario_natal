import { useState } from "react";
import "./Day08.css";

const IMAGE = "/day-08/puzzle.png";

const LEVELS = [
  { size: 3, label: "Fácil", detail: "3×3" },
  { size: 4, label: "Difícil", detail: "4×4" },
];

function shuffle(tiles) {
  const arr = [...tiles];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isSolved(tiles) {
  return tiles.every((tile, index) => tile === index);
}

function isSolvable(tiles, size) {
  const empty = size * size - 1;
  const flat = tiles.filter((t) => t !== empty);
  let inversions = 0;

  for (let i = 0; i < flat.length; i++) {
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[i] > flat[j]) inversions++;
    }
  }

  if (size % 2 === 1) {
    return inversions % 2 === 0;
  }

  const emptyRowFromBottom = size - Math.floor(tiles.indexOf(empty) / size);

  return (inversions + emptyRowFromBottom) % 2 === 1;
}

function createPuzzle(size) {
  let tiles;

  do {
    tiles = shuffle([...Array(size * size).keys()]);
  } while (!isSolvable(tiles, size) || isSolved(tiles));

  return tiles;
}

function Puzzle({ size, onChangeLevel }) {
  const empty = size * size - 1;

  const [tiles, setTiles] = useState(() => createPuzzle(size));
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const emptyIndex = tiles.indexOf(empty);

  function canMove(index) {
    const row = Math.floor(index / size);
    const col = index % size;
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;

    return (
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)
    );
  }

  function move(index) {
    if (won || !canMove(index)) return;

    const newTiles = [...tiles];
    [newTiles[index], newTiles[emptyIndex]] = [
      newTiles[emptyIndex],
      newTiles[index],
    ];

    setTiles(newTiles);
    setMoves((m) => m + 1);

    if (isSolved(newTiles)) {
      setWon(true);
    }
  }

  function restart() {
    setTiles(createPuzzle(size));
    setMoves(0);
    setWon(false);
  }

  return (
    <>
      <p className="day08__intro">
        Clica nas peças ao lado do espaço vazio para as mover e formar a
        nossa imagem.
      </p>

      <div
        className="day08__board"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
      >
        {tiles.map((tile, index) => {
          const isEmpty = tile === empty;
          const col = tile % size;
          const row = Math.floor(tile / size);

          return (
            <button
              key={index}
              type="button"
              className={`day08__tile ${
                isEmpty ? "day08__tile--empty" : ""
              } ${canMove(index) && !won ? "day08__tile--movable" : ""}`}
              onClick={() => move(index)}
              disabled={isEmpty || won}
              aria-label={`Peça ${tile + 1}`}
              style={
                isEmpty
                  ? undefined
                  : {
                      backgroundImage: `url(${IMAGE})`,
                      backgroundSize: `${size * 100}% ${size * 100}%`,
                      backgroundPosition: `${(col / (size - 1)) * 100}% ${
                        (row / (size - 1)) * 100
                      }%`,
                    }
              }
            />
          );
        })}
      </div>

      <div className="day08__info">
        <span>Movimentos: {moves}</span>
        <button type="button" className="day08__restart" onClick={restart}>
          {won ? "Jogar outra vez" : "Embaralhar"}
        </button>
        <button
          type="button"
          className="day08__restart"
          onClick={onChangeLevel}
        >
          Mudar dificuldade
        </button>
      </div>

      {won && (
        <p className="day08__win">
          Conseguiste! 
        </p>
      )}
    </>
  );
}

export default function Day08() {
  const [size, setSize] = useState(null);

  return (
    <div className="day08">
      {size === null ? (
        <>
          <p className="day08__intro">
            Escolhe a dificuldade e monta a nossa imagem.
          </p>

          <div className="day08__levels">
            {LEVELS.map((level) => (
              <button
                key={level.size}
                type="button"
                className="day08__level"
                onClick={() => setSize(level.size)}
              >
                <span className="day08__level-label">{level.label}</span>
                <span className="day08__level-detail">{level.detail}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <Puzzle
          key={size}
          size={size}
          onChangeLevel={() => setSize(null)}
        />
      )}
    </div>
  );
}