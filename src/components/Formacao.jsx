export default function Formacao({ t }) {
  const { titulo, itens } = t.formacao;
  return (
    <section id="formacao" aria-labelledby="titulo-formacao">
      <div className="faixa">
        <h2 id="titulo-formacao">{titulo}</h2>
        <div className="formacao">
          {itens.map((f) => (
            <div key={f.titulo}>
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
