import "./Day04.css";

const wallpapers = [
  {
    src: "/day-04/wallpaper-1.png",
    file: "wallpaper-1.png",
    label: "Wallpaper 1",
  },
  {
    src: "/day-04/wallpaper-2.png",
    file: "wallpaper-2.png",
    label: "Wallpaper 2",
  },
];

export default function Day04() {
  return (
    <div className="day04">
      <p className="day04__intro">
        
      </p>

      <div className="day04__grid">
        {wallpapers.map((wallpaper) => (
          <figure key={wallpaper.src} className="day04__item">
            <div className="day04__phone">
              <img
                className="day04__image"
                src={wallpaper.src}
                alt={wallpaper.label}
                loading="lazy"
              />
            </div>

            <a
              className="day04__download"
              href={wallpaper.src}
              download={wallpaper.file}
            >
              Descarregar
            </a>
          </figure>
        ))}
      </div>
    </div>
  );
}