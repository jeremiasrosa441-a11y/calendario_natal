import "./Day02.css";

const reasons = [
  "Pela tua paciência comigo.",
  "Pela tua compaixão pelos outros.",
  "Pelo teu amor pelos animais, mesmo quando às vezes nem são animais, mas dragões ou bichos que nem sequer existem.",
  "Pela forma como me falas, como se eu fosse um bebé.",
  "Pelo teu amor pelos livros e pela emoção que sentes ao lê-los.",
  "Por me incentivares a ser sempre melhor.",
  "Por tentares sempre ajudar-me a resolver os meus problemas.",
  "Por me inspirares a ser um melhor namorado e uma melhor pessoa.",
  "Pela forma como te preocupas comigo, mesmo nas coisas mais pequenas.",
  "Por conseguires fazer-me sorrir mesmo quando estou num dia mau.",
  "Pela tua maneira de falar.",
  "Por me permitires ser sensível e não ter medo de demonstrar o que sinto contigo.",
  "Pela maneira como te entusiasmas quando falas de algo de que gostas.",
  "Por teres um coração tão bonito.",
  "Por me fazeres sentir amado.",
  "Pela forma como me abraças e me fazes sentir que estou em casa.",
  "Por seres tu mesma comigo, sem precisares de fingir ser outra pessoa.",
  "Por todas as pequenas coisas que fazes e que talvez nem percebas que eu reparo.",
  "Por me ouvires, mesmo quando nem eu sei bem o que estou a dizer.",
  "Por tornares os meus dias melhores simplesmente por fazeres parte deles.",
  "Pela forma como olhas para o mundo e te preocupas com pessoas que muitas vezes são esquecidas.",
  "Por me fazeres querer construir um futuro contigo.",
  "Por todas as memórias que já criámos e por todas as que ainda vamos criar.",
  "Porque, mesmo depois de te conhecer tão bem, continuo a achar-te a pessoa mais fascinante do universo.",
  "Porque és tu. E, sinceramente, não precisava de mais nenhuma razão.",
];

export default function Day02() {
  return (
    <div className="day02">
      <p className="day02__intro">
        Eram 25 dias, por isso escolhi 25 razões. Há muitas mais, mas
        estas são as que me fazem dizer, todos os dias: amo-te...
      </p>

      <ol className="day02__list">
        {reasons.map((reason, index) => (
          <li
            key={index}
            className="day02__item"
            style={{ "--delay": `${index * 70}ms` }}
          >
            <span className="day02__number">{index + 1}</span>
            <span className="day02__text">{reason}</span>
          </li>
        ))}
      </ol>

      <p className="day02__outro">
        Amo-te, Sónia. ♡
      </p>
    </div>
  );
}