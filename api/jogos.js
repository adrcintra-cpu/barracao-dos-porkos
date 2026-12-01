/**
 * Próximos jogos do Palmeiras.
 * Fonte: rota pública do site oficial do clube (não documentada; pode mudar).
 * A resposta fica em cache na Vercel por 1 hora (e é servida "velha" por até 1 dia se a fonte cair).
 */
const FONTE = "https://palmeiras.com.br/wp-json/apiverdao/v1/jogos-mes";
const DIAS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

// "02/12" não traz o ano: escolhe o ano que deixa a data mais próxima de hoje.
function comAno(ddmm) {
  const [d, m] = String(ddmm || "").split("/").map(Number);
  if (!d || !m) return null;
  const hoje = new Date();
  const ano = hoje.getUTCFullYear();
  let melhor = null;
  for (const a of [ano - 1, ano, ano + 1]) {
    const dt = new Date(Date.UTC(a, m - 1, d, 12));
    if (!melhor || Math.abs(dt - hoje) < Math.abs(melhor - hoje)) melhor = dt;
  }
  return melhor;
}

const txt = (v) => String(v ?? "").trim();

export default async function handler(req, res) {
  try {
    const r = await fetch(FONTE, { headers: { Accept: "application/json", "User-Agent": "barracao-dos-porkos/1.0" } });
    if (!r.ok) throw new Error("fonte " + r.status);
    const dados = await r.json();
    const jogos = (dados.jogos || []).map((j) => {
      const dt = comAno(j.data_jogo);
      return {
        id: txt(j.id),
        mandante: { nome: txt(j.time_casa), escudo: txt(j.urlImgMandante), placar: txt(j.placar_casa) },
        visitante: { nome: txt(j.time_visitante), escudo: txt(j.urlImgVisitante), placar: txt(j.placar_visitante) },
        data: txt(j.data_jogo),
        dia: dt ? DIAS[dt.getUTCDay()] : "",
        iso: dt ? dt.toISOString().slice(0, 10) : "",
        hora: txt(j.hora1 || j.hora).replace(":", "h").replace(/^(\d\d)h00$/, "$1h"),
        estadio: txt(j.estadio),
        campeonato: txt(j.campeonato),
        rodada: txt(j.rodada),
        transmissao: txt(j.excecao),
        link: j.id ? `https://palmeiras.com.br/jogo/?idjogo=${encodeURIComponent(txt(j.id))}` : "",
      };
    });
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ ok: true, jogos });
  } catch (e) {
    console.error("jogos:", e);
    res.setHeader("Cache-Control", "public, s-maxage=300");
    return res.status(502).json({ ok: false, jogos: [] });
  }
}
