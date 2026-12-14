// API do Instagram via Login do Facebook (Instagram conectado à Página "Luciano Vitor Dev")
const API = "https://graph.facebook.com/v23.0";

function token() {
  const t = process.env.PAGE_TOKEN;
  if (!t) throw new Error("PAGE_TOKEN não configurado");
  return t;
}

async function call(path, { method = "GET", body } = {}) {
  const sep = path.includes("?") ? "&" : "?";
  const res = await fetch(`${API}${path}${sep}access_token=${encodeURIComponent(token())}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("Erro na API da Meta", path.split("?")[0], res.status, JSON.stringify(data));
  }
  return { ok: res.ok, data };
}

// Mensagem privada em resposta a um comentário (1 por comentário, até 7 dias)
export function privateReply(commentId, message) {
  return call(`/${process.env.PAGE_ID}/messages`, {
    method: "POST",
    body: { recipient: { comment_id: commentId }, message },
  });
}

// Mensagem normal no direct (só depois que a pessoa respondeu)
export function sendMessage(userId, message) {
  return call(`/${process.env.PAGE_ID}/messages`, {
    method: "POST",
    body: { recipient: { id: userId }, message },
  });
}

// Resposta pública embaixo do comentário
export function replyToComment(commentId, text) {
  return call(`/${commentId}/replies`, { method: "POST", body: { message: text } });
}

// A pessoa segue a conta? (só funciona depois que ela mandou mensagem)
export async function followsMe(userId) {
  const { ok, data } = await call(`/${userId}?fields=username,is_user_follow_business`);
  if (!ok) return null;
  return data.is_user_follow_business === true;
}
