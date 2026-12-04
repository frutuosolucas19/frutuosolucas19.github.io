export default function Tecnologias({ t }) {
  const { titulo, grupos } = t.tecnologias;
  return (
    <section id="tecnologias" aria-labelledby="titulo-tecnologias">
      <div className="faixa">
        <h2 id="titulo-tecnologias">{titulo}</h2>
        <div className="grupos">
          {grupos.map((g) => (
            <div key={g.grupo}>
              <h3>{g.grupo}</h3>
              <ul>
                {g.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
