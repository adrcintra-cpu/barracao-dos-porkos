/**
 * Destaque em verde neon: marque a palavra com asteriscos no conteudo.ts.
 * Ex.: "Um barracão. Uma *porcada*. Uma paixão só."
 */
const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Texto com *palavra* -> HTML com <em class="neon">palavra</em> */
export const destaque = (t: string) => esc(t).replace(/\*(.+?)\*/g, '<em class="neon">$1</em>');

/** Texto sem as marcações (para alt, aria-label etc.) */
export const semMarcas = (t: string) => t.replace(/\*/g, "");

/** Quebra em palavras, indicando quais estão em destaque (para revelar palavra a palavra) */
export const palavras = (t: string) => {
  let dentro = false;
  return t.split(/\s+/).map((w) => {
    const abre = w.startsWith("*");
    if (abre) dentro = true;
    const neon = dentro;
    if (w.replace(/[.,!?;:]+$/, "").endsWith("*")) dentro = false;
    return { texto: w.replace(/\*/g, ""), neon };
  });
};
