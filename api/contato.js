/**
 * Formulário de contato → e-mail via Resend.
 * Variáveis de ambiente (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  (obrigatória) chave da API do Resend
 *   CONTATO_PARA    destino das mensagens (padrão: andre@andrecintra.com.br)
 *   CONTATO_DE      remetente; precisa ser de um domínio verificado no Resend
 *                   (padrão: onboarding@resend.dev, que só entrega no e-mail dono da conta Resend)
 */
const PARA = process.env.CONTATO_PARA || "andre@andrecintra.com.br";
const DE = process.env.CONTATO_DE || "Barracão dos Porkos <onboarding@resend.dev>";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const limpar = (s, max) => String(s ?? "").trim().slice(0, max);

export default async function handler(req, res) {
  const querJson = (req.headers.accept || "").includes("application/json");
  const responder = (status, ok, msg) => {
    if (querJson) return res.status(status).json({ ok, message: msg });
    // Sem JavaScript: volta para o site
    res.statusCode = 303;
    res.setHeader("Location", ok ? "/?enviado=1#contato" : "/?enviado=0#contato");
    return res.end();
  };

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Use POST." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = Object.fromEntries(new URLSearchParams(body));
    }
  }

  // Campo-armadilha para robôs: se vier preenchido, finge sucesso e descarta.
  if (body._honey) return responder(200, true, "ok");

  const nome = limpar(body.nome, 120);
  const email = limpar(body.email, 200);
  const whatsapp = limpar(body.whatsapp, 40);
  const mensagem = limpar(body.mensagem, 5000);

  if (!nome || !mensagem || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return responder(400, false, "Preencha nome, e-mail válido e mensagem.");
  }

  const chave = process.env.RESEND_API_KEY;
  if (!chave) {
    console.error("RESEND_API_KEY não configurada");
    return responder(500, false, "Envio indisponível no momento.");
  }

  const linhas = [
    ["Nome", nome],
    ["E-mail", email],
    ["WhatsApp", whatsapp || "—"],
  ];
  const html = `
    <div style="font-family:Arial,sans-serif;color:#183f38">
      <h2 style="margin:0 0 12px">Novo contato pelo site 🐷</h2>
      <table cellpadding="8" style="border-collapse:collapse">
        ${linhas
          .map(
            ([k, v]) =>
              `<tr><td style="background:#e8f0ec;font-weight:bold">${k}</td><td>${esc(v)}</td></tr>`
          )
          .join("")}
      </table>
      <p style="margin:16px 0 4px;font-weight:bold">Mensagem</p>
      <p style="white-space:pre-wrap;margin:0">${esc(mensagem)}</p>
      <p style="margin-top:24px;color:#6b8a80;font-size:12px">Enviado pelo formulário de barracao-dos-porkos.vercel.app</p>
    </div>`;
  const text = `Novo contato pelo site\n\nNome: ${nome}\nE-mail: ${email}\nWhatsApp: ${whatsapp || "—"}\n\nMensagem:\n${mensagem}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: DE,
        to: [PARA],
        reply_to: email,
        subject: `Novo contato pelo site — ${nome}`,
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error("Resend", r.status, await r.text());
      return responder(502, false, "Não foi possível enviar agora.");
    }
    return responder(200, true, "ok");
  } catch (e) {
    console.error("Resend erro", e);
    return responder(502, false, "Não foi possível enviar agora.");
  }
}
