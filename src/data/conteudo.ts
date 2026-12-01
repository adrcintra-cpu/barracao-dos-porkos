/**
 * BASE DE CONHECIMENTO — Barracão dos Porkos
 * ------------------------------------------------------------------
 * Todo o texto do site vive aqui. Edite este arquivo e o site muda.
 * Itens marcados com  TODO  são provisórios e precisam do dado real.
 * Nos títulos, a palavra entre *asteriscos* aparece em verde neon.
 */

export const site = {
  nome: "Barracão dos Porkos",
  titulo: "Barracão dos Porkos — Avanti, Palestra!",
  descricao:
    "O barracão da porcada: torcida, resenha e cerveja gelada pelo Palmeiras. Faça parte, ouça a Rádio Barracão e siga nas redes.",
  url: "", // TODO: domínio de produção, ex.: https://barracaodosporkos.com.br
};

export const nav = [
  { id: "quem-somos", label: "Quem somos" },
  { id: "amor-ao-palestra", label: "Amor ao Palestra" },
  { id: "faca-parte", label: "Faça parte" },
  { id: "radio", label: "Rádio" },
  { id: "parceiros", label: "Parceiros" },
  { id: "contato", label: "Contato" },
];

/* 00 — BANNER ---------------------------------------------------- */
export const banner = {
  eyebrow: "Barracão oficial da porcada",
  tag: "[ AVANTI · PALESTRA ]",
  titulo: ["Aqui o", "Palmeiras", "nunca joga", "sozinho."],
  sub: "Torcida, resenha e cerveja gelada. Todo jogo, toda semana, o ano inteiro.",
  cta: { label: "Faça parte", href: "#faca-parte" },
};

/* 01 — QUEM SOMOS ------------------------------------------------ */
export const quemSomos = {
  label: "Quem somos",
  titulo: "Um barracão. Uma *porcada*. Uma paixão só.",
  texto: [
    // TODO: substituir pela história real do Barracão
    "O Barracão dos Porkos nasceu de um grupo de amigos que não sabia assistir ao Palmeiras de outro jeito: junto, aos gritos e com o copo cheio.",
    "Hoje é ponto de encontro de palmeirenses de todas as idades — gente que transforma cada jogo em festa e cada vitória em história pra contar.",
  ],
  numeros: [
    // TODO: números reais
    { valor: "20XX", rotulo: "fundação do barracão" },
    { valor: "000+", rotulo: "porkos na família" },
    { valor: "38", rotulo: "rodadas por ano, todas juntas" },
  ],
};

/* 02 — AMOR AO PALESTRA ------------------------------------------ */
export const amorAoPalestra = {
  label: "Amor ao Palestra",
  manifesto:
    "Chamaram de porco pra ofender. A gente pegou o apelido, vestiu a camisa e transformou em *orgulho*.",
  texto:
    "Desde 1914 o Palestra é mais que um time: é herança de família, é domingo sagrado, é arquibancada cantando. No Barracão a gente honra essa história em cada jogo.",
  marquee: ["Avanti Palestra", "Porco", "Maior campeão do Brasil", "Barracão dos Porkos"],
};

/* 03 — FAÇA PARTE ------------------------------------------------ */
export const facaParte = {
  label: "Faça parte",
  titulo: "Chega mais. Tem lugar na *mesa*.",
  passos: [
    {
      n: "01",
      titulo: "*Assista* com a gente",
      texto: "Todos os jogos no telão, com a porcada reunida e a resenha rolando.",
      tag: "jogos",
    },
    {
      n: "02",
      titulo: "Entre pro *grupo*",
      texto: "Receba a agenda dos jogos, eventos e promoções em primeira mão.",
      tag: "comunidade",
    },
    {
      n: "03",
      titulo: "Vista o *manto*",
      texto: "Camisas, bonés e kits exclusivos do Barracão. Porko que é porko anda uniformizado.",
      tag: "loja",
    },
  ],
  cta: { label: "Quero entrar no grupo", href: "https://wa.me/55XXXXXXXXXXX" }, // TODO: WhatsApp
};

/* 04 — RÁDIO BARRACÃO -------------------------------------------- */
export const radio = {
  label: "Rádio Barracão",
  titulo: "Rádio *Barracão*",
  texto:
    "Pré-jogo, pós-jogo e a resenha que não cabe no grupo. A voz da porcada, no ar.",
  artista: "Palestrino AC",
  // Faixas do iPod (YouTube — canal Palestrino AC). A primeira é a que aparece selecionada.
  faixas: [
    { id: "FNYOP7LY6EA", titulo: "Barracão dos Porkos" },
    { id: "npupEtf1mtE", titulo: "O Tetra É Nosso!" },
    { id: "9zLp2Sv083A", titulo: "Da Quebrada pra América Inteira!" },
    { id: "FtdwUsQ6pAo", titulo: "Seleção Verde" },
    { id: "rt_DrDc6up0", titulo: "Manto de Pai pra Filho" },
  ],
  // Item "Spotify" do menu do iPod
  spotifyUri: "spotify:artist:1ou5IaI1OjwomKnurJ9tsM",
  links: [
    { label: "Spotify", href: "https://open.spotify.com/artist/1ou5IaI1OjwomKnurJ9tsM" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCgcVAcqCKMcdXNI4Rv7ZFUQ" },
  ],
};

/* 05 — EMPRESAS QUE ACREDITAM ------------------------------------ */
export const parceiros = {
  label: "Empresas que acreditam",
  titulo: "Quem fecha com a *porcada*.",
  // TODO: adicionar logos em /public/parceiros/ e preencher { nome, logo, href }
  lista: [] as { nome: string; logo?: string; href?: string }[],
  vagas: 6,
  cta: { label: "Seja parceiro", href: "mailto:contato@barracaodosporkos.com.br" }, // TODO
};

/* RODAPÉ ------------------------------------------------------- */
export const rodape = {
  frase: "Avanti, *Palestra!*",
};

/* 06 — SIGAM NAS REDES ------------------------------------------- */
export const redes = {
  label: "Sigam nas redes",
  handle: "@barracaodosporkos", // TODO: confirmar
  lista: [
    { nome: "Instagram", href: "#" }, // TODO
    { nome: "TikTok", href: "#" }, // TODO
    { nome: "YouTube", href: "#" }, // TODO
    { nome: "X", href: "#" }, // TODO
  ],
};

/* 07 — CONTATO --------------------------------------------------- */
export const contato = {
  label: "Contato",
  titulo: "Bora *falar?*",
  canais: [
    { rotulo: "WhatsApp", valor: "(11) 00000-0000", href: "https://wa.me/55XXXXXXXXXXX" }, // TODO
    { rotulo: "E-mail", valor: "contato@barracaodosporkos.com.br", href: "mailto:contato@barracaodosporkos.com.br" }, // TODO
    { rotulo: "Endereço", valor: "Rua Exemplo, 000 — São Paulo/SP", href: "#" }, // TODO
  ],
};
