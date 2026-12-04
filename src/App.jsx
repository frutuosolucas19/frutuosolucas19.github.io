import { useEffect, useState } from "react";
import Abertura from "./components/Abertura.jsx";
import Projeto from "./components/Projeto.jsx";
import Experiencia from "./components/Experiencia.jsx";
import Tecnologias from "./components/Tecnologias.jsx";
import Formacao from "./components/Formacao.jsx";
import Braille from "./components/Braille.jsx";
import { conteudo } from "./data.js";

// Idioma inicial: ?lang=en no link, depois a escolha salva, depois o idioma do navegador
function idiomaInicial() {
  const daUrl = new URLSearchParams(window.location.search).get("lang");
  if (daUrl === "pt" || daUrl === "en") return daUrl;
  try {
    const salvo = localStorage.getItem("idioma");
    if (salvo === "pt" || salvo === "en") return salvo;
  } catch {
    // navegador sem localStorage: segue para o idioma do navegador
  }
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const t = conteudo[idioma];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.descricao);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", idioma);
    window.history.replaceState(null, "", url);
    try {
      localStorage.setItem("idioma", idioma);
    } catch {
      // sem localStorage o site funciona igual, só não lembra a escolha
    }
  }, [idioma, t]);

  return (
    <>
      <a className="pular" href="#conteudo">{t.pular}</a>
      <Abertura t={t} idioma={idioma} setIdioma={setIdioma} />
      <main id="conteudo">
        <Projeto t={t} />
        <Experiencia t={t} />
        <Tecnologias t={t} />
        <Formacao t={t} />
      </main>
      <footer>
        <div className="faixa">
          <Braille palavra="lf" className="braille-rodape" />
          <p>
            {t.perfil.nome}, {t.perfil.cidade}.{" "}
            <a href={t.perfil.github}>{t.perfil.github.replace("https://", "")}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
