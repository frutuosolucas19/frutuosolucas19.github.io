// Escreve uma palavra em braille com pontos desenhados em SVG.
// Numeração da cela: 1 2 3 na coluna da esquerda, 4 5 6 na da direita.
const CELAS = {
  a: [1], b: [1, 2], c: [1, 4], d: [1, 4, 5], e: [1, 5], f: [1, 2, 4], g: [1, 2, 4, 5],
  h: [1, 2, 5], i: [2, 4], j: [2, 4, 5], k: [1, 3], l: [1, 2, 3], m: [1, 3, 4], n: [1, 3, 4, 5],
  o: [1, 3, 5], p: [1, 2, 3, 4], q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5], s: [2, 3, 4], t: [2, 3, 4, 5],
  u: [1, 3, 6], v: [1, 2, 3, 6], w: [2, 4, 5, 6], x: [1, 3, 4, 6], y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6],
};

// Posição (coluna, linha) de cada ponto dentro da cela
const POSICAO = { 1: [0, 0], 2: [0, 1], 3: [0, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2] };

export default function Braille({ palavra, className = "" }) {
  const passo = 22; // distância entre pontos
  const larguraCela = passo * 2 + 14;
  const letras = palavra.toLowerCase().split("");
  let ordem = 0;

  return (
    <svg
      className={`braille ${className}`}
      viewBox={`0 0 ${letras.length * larguraCela} ${passo * 3}`}
      aria-hidden="true"
      focusable="false"
    >
      {letras.map((letra, i) =>
        [1, 2, 3, 4, 5, 6].map((n) => {
          const [col, lin] = POSICAO[n];
          const alto = CELAS[letra]?.includes(n);
          return (
            <circle
              key={`${i}-${n}`}
              cx={i * larguraCela + col * passo + passo / 2}
              cy={lin * passo + passo / 2}
              r={alto ? 7.5 : 3}
              className={alto ? "ponto alto" : "ponto"}
              style={alto ? { animationDelay: `${(ordem++) * 70}ms` } : undefined}
            />
          );
        })
      )}
    </svg>
  );
}
