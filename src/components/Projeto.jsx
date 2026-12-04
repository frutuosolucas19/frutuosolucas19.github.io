import { testeApi } from "../data.js";

export default function Projeto({ t }) {
  const p = t.projeto;
  return (
    <section className="projeto" id="projeto" aria-labelledby="titulo-projeto">
      <div className="faixa">
        <h2 id="titulo-projeto">Acessibilit Report</h2>
        <p className="sobre-titulo">{p.subtitulo}</p>
        {p.paragrafos.map((texto) => (
          <p key={texto}>{texto}</p>
        ))}

        <ul className="telas" aria-label={p.rotuloTelas}>
          {p.telas.map((tela) => (
            <li key={tela.arquivo}>
              <figure>
                <img src={`/telas/${tela.arquivo}`} width="389" height="865" loading="lazy" alt={tela.alt} />
                <figcaption>{tela.legenda}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <ol className="fluxo" aria-label={p.rotuloFluxo}>
          {p.fluxo.map((etapa) => (
            <li key={etapa.titulo}>
              <h3>{etapa.titulo}</h3>
              <p>{etapa.texto}</p>
            </li>
          ))}
        </ol>

        <p>{p.testes}</p>

        <details className="codigo">
          <summary>{p.verTeste}</summary>
          <p>{p.explicaTeste}</p>
          <pre lang="pt-BR">
            <code>{testeApi}</code>
          </pre>
        </details>

        <ul className="links-projeto">
          {p.links.map((l) => (
            <li key={l.url}>
              <a href={l.url}>{l.rotulo}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
