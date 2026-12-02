/**
 * BASE DE CONHECIMENTO — Barracão dos Porkos
 * ------------------------------------------------------------------
 * Todo o texto do site vive aqui. Edite este arquivo e o site muda.
 * Nos títulos, a palavra entre *asteriscos* aparece em verde neon.
 *
 * Regras de conteúdo:
 * - Nada de números fictícios (fundação, integrantes, rodadas).
 * - O Barracão NÃO é torcida organizada: é um grupo de amigos.
 * - Não anunciar produtos, serviços ou eventos sem confirmação.
 * - Contatos e redes só entram com o dado real (itens vazios ficam ocultos).
 */

export const site = {
  nome: "Barracão dos Porkos",
  titulo: "Barracão dos Porkos — Avanti, Palestra!",
  descricao:
    "Um barracão, grandes amigos, chope gelado e uma paixão que não se explica. Aqui, ser palmeirense é um jeito de viver.",
  url: "https://www.barracaodosporkos.com.br",
};

/* Rastreamento: preencha os IDs para ativar. Nada carrega sem o aceite de cookies. */
export const rastreamento = {
  gtm: "GTM-T98L8SSQ", // Google Tag Manager, ex.: "GTM-XXXXXXX"
  ga4: "G-3T29T9YYEZ", // Google Analytics 4 (carregado direto; não criar outra tag GA4 no GTM)
};

export const nav = [
  { id: "nossa-historia", label: "Nossa história" },
  { id: "jogos", label: "Jogos" },
  { id: "amor-ao-palestra", label: "Amor ao Palestra" },
  { id: "a-resenha", label: "A resenha" },
  { id: "fotos", label: "Fotos" },
  { id: "radio", label: "Rádio" },
  { id: "parceiros", label: "Parceiros" },
  { id: "contato", label: "Contato" },
];

/* 01 — BANNER PRINCIPAL ------------------------------------------ */
export const banner = {
  eyebrow: "Onde a amizade veste verde.",
  tag: "[ AVANTI · PALESTRA ]",
  // "Palmeiras" (2ª linha) aparece em verde neon
  titulo: ["Aqui o", "Palmeiras", "nunca joga", "sozinho."],
  sub: "Um barracão, grandes amigos, chope gelado e uma paixão que não se explica. Aqui, ser palmeirense é um jeito de viver.",
  cta: { label: "Conheça nossa história", href: "#nossa-historia" },
  cta2: { label: "Ouça nosso som", href: "#radio" },
};

/* 02 — NOSSA HISTÓRIA -------------------------------------------- */
export const quemSomos = {
  id: "nossa-historia",
  label: "Nossa história",
  titulo: "De amigos de resenha a *irmãos* de arquibancada.",
  texto: [
    "O Barracão dos Porkos representa muito mais do que um lugar para assistir aos jogos do Palmeiras. É o ponto de encontro de amigos unidos por uma paixão em comum.",
    "Em meio à simplicidade do barracão, ao velho trator, ao chope gelado e às boas resenhas, cada encontro ganha uma história.",
    "É onde a gente discute escalação, reclama do juiz, comemora gol, sofre até o último minuto e encontra motivos para brindar.",
    "O resultado pode até mudar. A amizade e o amor pelo Palmeiras, jamais.",
  ],
  destaques: [
    { rotulo: "Uma paixão", valor: "Palmeiras." },
    { rotulo: "Uma tradição", valor: "Estar juntos." },
    { rotulo: "Um sentimento", valor: "Ser Palestra." },
  ],
};

/* PRÓXIMOS JOGOS (depois de Nossa história) ------------------------ */
export const jogos = {
  id: "jogos",
  label: "Próximos jogos",
  titulo: "Próximos jogos do *Verdão*.",
  texto: "A agenda do Palmeiras, atualizada direto do site oficial do clube.",
  endpoint: "/api/jogos", // função na Vercel que lê palmeiras.com.br
  calendario: { label: "Calendário completo", href: "https://palmeiras.com.br/calendario/" },
  fonte: "Fonte: palmeiras.com.br",
  semJogos: "Agenda indisponível agora. Confira o calendário completo no site do Palmeiras.",
};

/* 03 — AMOR AO PALESTRA ------------------------------------------ */
export const amorAoPalestra = {
  label: "Amor ao Palestra",
  manifesto: "O verde está no *sangue*.",
  texto: [
    "Não importa o campeonato, o adversário ou a fase. Quando o Palmeiras entra em campo, o coração bate diferente.",
    "Ser Porko é carregar com orgulho nossas cores, respeitar nossa história e acreditar até o último apito.",
    "Porque o Palmeiras não é apenas o time que escolhemos torcer. É parte de quem somos.",
  ],
  frase: "O jogo acaba. A paixão continua.",
  marquee: ["Avanti Palestra", "Porco", "O verde está no sangue", "Barracão dos Porkos"],
};

/* 04 — A RESENHA ------------------------------------------------- */
export const facaParte = {
  id: "a-resenha",
  label: "A resenha",
  titulo: "O jogo é o motivo. A amizade é o que *fica*.",
  passos: [
    {
      n: "+70",
      titulo: "*Loucos*",
      texto: "Unidos por uma paixão que não se explica.",
      tag: "porcada",
    },
    {
      n: "100%",
      titulo: "*Palestrinos*",
      texto: "Aqui, todo mundo fala a mesma língua: Palmeiras.",
      tag: "verdão",
    },
    {
      n: "∞",
      titulo: "*Resenha*",
      texto: "O jogo acaba, mas a amizade continua.",
      tag: "amizade",
    },
  ],
};

/* 05 — GALERIA (fotos do Instagram @barracaodosporko) ------------- */
export const galeria = {
  id: "fotos",
  label: "Fotos",
  titulo: "Cada encontro vira *história*.",
  texto:
    "O barracão cheio, a bandeira estendida, a porcada reunida. Alguns dos nossos momentos — tem muito mais no Instagram.",
  perfil: { label: "Ver mais no Instagram", href: "https://www.instagram.com/barracaodosporko/" },
  // 4 fotos em /public/media/fotos/, exibidas quadradas. Cada uma abre o post original no Instagram.
  fotos: [
    { src: "/media/fotos/bdp-foto-01.webp", w: 480, h: 640, alt: "Porcada fazendo festa com sinalizadores verdes dentro do barracão", post: "https://www.instagram.com/barracaodosporko/p/DgVIfNupeXa/" },
    { src: "/media/fotos/bdp-foto-03.webp", w: 640, h: 640, alt: "Porcada na rua, à noite, com a bandeirona do Barracão dos Porkos", post: "https://www.instagram.com/barracaodosporko/p/DVpm0a2jOZg/" },
    { src: "/media/fotos/bdp-foto-04.webp", w: 640, h: 640, alt: "Porcada reunida à noite na mata, com a bandeira do Barracão dos Porkos", post: "https://www.instagram.com/barracaodosporko/p/DVpUopFDISH/" },
    { src: "/media/fotos/bdp-foto-08.webp", w: 640, h: 640, alt: "Amigos de verde reunidos em frente à bandeira do Barracão", post: "https://www.instagram.com/barracaodosporko/p/DLRLxZkM0_9/" },
  ],
};

/* 06 — RÁDIO BARRACÃO -------------------------------------------- */
export const radio = {
  label: "Rádio Barracão",
  titulo: "Nossa paixão virou *música*.",
  texto: [
    "Tem sentimento que não cabe em palavras. Precisa virar canto, batida e refrão.",
    "O Palestrino AC transforma a paixão pelo Verdão em música, celebrando nossas histórias, nossas conquistas e o orgulho de ser palmeirense.",
    "Do Barracão para as plataformas digitais, uma trilha sonora feita para quem carrega o verde no coração.",
  ],
  // Convite abaixo do iPod
  dica: {
    titulo: "Pode mexer: o iPod funciona!",
    texto: "Gire a roda ou use ⏮ ⏭ para escolher a faixa e aperte o botão do meio para tocar. MENU volta para a lista.",
  },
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
    { label: "Ouça no Spotify", href: "https://open.spotify.com/artist/1ou5IaI1OjwomKnurJ9tsM" },
    { label: "Ouça no YouTube", href: "https://www.youtube.com/channel/UCgcVAcqCKMcdXNI4Rv7ZFUQ" },
  ],
};

/* 07 — PARCEIROS ------------------------------------------------- */
export const parceiros = {
  label: "Parceiros",
  titulo: "Quem fortalece nossa *resenha*.",
  texto:
    "Amigos e parceiros que compartilham da nossa paixão e ajudam a manter viva a tradição do Barracão dos Porkos.",
  // Logos em /public/media/parceiros/. "escala" aumenta/diminui o logo (1 = padrão).
  lista: [
    { nome: "OXYCOM", logo: "/media/parceiros/oxycom.svg", escala: 1.25, href: "https://oxycom.tech" },
    { nome: "Gazzotto Rural Pride BBQ", logo: "/media/parceiros/gazotto.svg", escala: 1.45, href: "https://gazzotto.com.br" },
    { nome: "Titanium", logo: "/media/parceiros/titanium.svg", href: "https://titaniumm.com.br" },
    { nome: "Villa Aparecida Panetteria", logo: "/media/parceiros/villa-aparecida.svg", escala: 1.5, href: "https://www.instagram.com/padariavillaaparecida" },
    { nome: "TechBrisa Climatização", logo: "/media/parceiros/techbrisa.svg", escala: 1.3, href: "https://www.instagram.com/techbrisaclimatizadores/" },
    { nome: "Carro Véio Gastrobar", logo: "/media/parceiros/carro-velho.svg", escala: 1.6, href: "https://app.cardapioweb.com/carro_veio_gastrobar" },
  ] as { nome: string; logo?: string; href?: string; escala?: number }[],
  vagas: 6, // espaços exibidos enquanto a lista não está completa
};

/* 08 — REDES SOCIAIS --------------------------------------------- */
export const redes = {
  label: "Redes sociais",
  titulo: "A resenha continua por *aqui*.",
  texto:
    "Acompanhe nossos momentos, bastidores, brincadeiras, músicas e toda a paixão da porcada pelo Verdão.",
  // Só aparecem as redes com link preenchido.
  lista: [
    { nome: "Instagram", href: "https://www.instagram.com/barracaodosporko/" },
    { nome: "TikTok", href: "" }, // preencher com o perfil real
    { nome: "YouTube", href: "https://www.youtube.com/channel/UCgcVAcqCKMcdXNI4Rv7ZFUQ" },
    { nome: "Spotify", href: "https://open.spotify.com/artist/1ou5IaI1OjwomKnurJ9tsM" },
  ],
};

/* 09 — CONTATO --------------------------------------------------- */
export const contato = {
  label: "Contato",
  titulo: "Chega mais, *Porko!*",
  texto:
    "Quer trocar uma ideia, conhecer nossa história ou falar com a porcada? Entre em contato.",
  // Só aparecem os canais preenchidos. Ex.:
  // { rotulo: "WhatsApp", valor: "(11) 9xxxx-xxxx", href: "https://wa.me/5511..." }
  canais: [] as { rotulo: string; valor: string; href: string }[],
  // Formulário: ao enviar, abre o app de e-mail do visitante com a mensagem pronta
  // para o endereço abaixo (sem serviço externo).
  formulario: {
    para: "contato@barracaodosporkos.com.br",
    assunto: "Contato pelo site — Barracão dos Porkos",
    botao: "Enviar mensagem",
    aviso: "Abrimos seu app de e-mail com a mensagem pronta — é só enviar. Avanti!",
  },
};

/* FAIXA #MAIORCAMPEÃODOBRASIL (antes do rodapé) ------------------ */
export const maiorCampeao = {
  imagem: "/media/maior-campeao-do-brasil.webp",
  imagemSm: "/media/maior-campeao-do-brasil-sm.webp",
  alt: "#MaiorCampeãoDoBrasil — Palmeiras campeão brasileiro em 1960, 1967, 1967, 1969, 1972, 1973, 1993, 1994, 1998, 2000, 2012, 2015, 2016, 2018, 2020, 2022 e 2023",
};

/* RODAPÉ --------------------------------------------------------- */
export const rodape = {
  nome: "Barracão dos Porkos",
  tagline:
    "Amizade que virou família. Futebol que virou tradição. Palmeiras que virou religião.",
  frase: "Avanti, *Palestra!*",
  credito: { texto: "Desenvolvido por", nome: "OXYCOM", href: "https://oxycom.tech" },
};
