import Braille from "./Braille.jsx";

// Cada opção é escrita no próprio idioma, com o atributo lang certo para o leitor de tela pronunciar
const OPCOES = [
  { codigo: "pt", rotulo: "Português", lang: "pt-BR" },
  { codigo: "en", rotulo: "English", lang: "en" },
];

export default function Abertura({ t, idioma, setIdioma }) {
  return (
    <header className="abertura">
      <div className="faixa">
        <div className="idiomas" role="group" aria-label={t.idioma}>
          {OPCOES.map((o) => (
            <button
              key={o.codigo}
              type="button"
              lang={o.lang}
              aria-pressed={idioma === o.codigo}
              onClick={() => setIdioma(o.codigo)}
            >
              {o.rotulo}
            </button>
          ))}
        </div>
      </div>

      <div className="faixa abertura-grade">
        <div>
          <h1 className="nome">{t.perfil.nome}</h1>
          <p className="papel">{t.perfil.papel}</p>
          <p className="apresentacao">{t.perfil.apresentacao}</p>

          <ul className="contato">
            {t.contatos.map((c) => (
              <li key={c.url}>
                <a href={c.url}>{c.rotulo}</a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="assinatura">
          <Braille palavra="lucas" />
          <figcaption>{t.braille}</figcaption>
        </figure>
      </div>
    </header>
  );
}
