export default function Experiencia({ t }) {
  const { titulo, itens } = t.experiencia;
  return (
    <section id="experiencia" aria-labelledby="titulo-experiencia">
      <div className="faixa">
        <h2 id="titulo-experiencia">{titulo}</h2>
        <ol className="linha">
          {itens.map((e) => (
            <li key={e.empresa}>
              <p className="periodo">{e.periodo}</p>
              <div>
                <h3>{e.empresa}</h3>
                <p className="cargo">{e.cargo}</p>
                <p>{e.texto}</p>
                {e.degraus && (
                  <ol className="degraus">
                    {e.degraus.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ol>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
