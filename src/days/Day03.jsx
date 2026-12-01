import "./Day03.css";

const poem = [
  [
    "Yo sé que esto es un poco cursi,",
    "rimando palabras en español,",
    "pero aunque lo sea, quiero hacerlo",
    "y dedicarte esto con todo mi amor.",
  ],
  [
    "Porque no hay forma de explicar",
    "lo que siente mi corazón",
    "cuando te escucho, cuando estoy contigo,",
    "cuando desaparece todo el dolor.",
  ],
  [
    "Todo mi ruido se calla,",
    "todo mi desorden se ordena,",
    "me siento en casa,",
    "cuando estoy entre tus brazos, sin importar lo que suceda.",
  ],
  [
    "Te amo como nunca amé,",
    "quiero construir un futuro contigo,",
    "nunca voy a dejar de decirte que sos hermosa,",
    "y siempre quiero ser tu eterno amigo.(e o teu namorado caralho)",
  ],
];

const poemTitle = "";
const signature = "";

export default function Day03() {
  let lineIndex = 0;

  return (
    <div className="day03">
      <p className="day03__title">{poemTitle}</p>

      <div className="day03__poem">
        {poem.map((stanza, stanzaIndex) => (
          <p key={stanzaIndex} className="day03__stanza">
            {stanza.map((line) => {
              const delay = lineIndex * 450;
              lineIndex += 1;

              return (
                <span
                  key={line}
                  className="day03__line"
                  style={{ "--delay": `${delay}ms` }}
                >
                  {line}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <p
        className="day03__signature"
        style={{ "--delay": `${lineIndex * 450 + 400}ms` }}
      >
        {signature} ♡
      </p>
    </div>
  );
}