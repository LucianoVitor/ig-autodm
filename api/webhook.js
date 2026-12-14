import crypto from "node:crypto";
import { KEYWORDS } from "../lib/keywords.js";
import { PUBLIC_REPLY, askToFollow, notFollowingYet, deliver } from "../lib/messages.js";
import { privateReply, sendMessage, replyToComment, followsMe } from "../lib/instagram.js";

// Tira acento e deixa maiúsculo: "agêntes!" -> "AGENTES!"
const norm = (s = "") =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

// Acha a palavra-chave dentro de um texto (palavra inteira)
function findKeyword(text) {
  const words = norm(text).split(/[^A-Z0-9]+/).filter(Boolean);
  return Object.keys(KEYWORDS).find((k) => words.includes(norm(k)));
}

// Meta verifica o webhook com GET
export function GET(request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const verify = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  const expected = process.env.VERIFY_TOKEN || "lucianovitordev-autodm";
  if (mode === "subscribe" && verify === expected) {
    return new Response(challenge, { status: 200 });
  }
  return new Response("ok", { status: 200 });
}

function validSignature(raw, header) {
  const secret = process.env.APP_SECRET;
  if (!secret || !header) return false;
  const expected =
    "sha256=" + crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(header);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function handleComment(value) {
  const myId = process.env.IG_USER_ID;
  if (!value?.id || value?.from?.id === myId) return; // ignora meus próprios comentários
  if (value.parent_id) return; // ignora respostas dentro de comentários
  const keyword = findKeyword(value.text);
  if (!keyword) return;

  await privateReply(value.id, askToFollow(keyword));
  const reply = PUBLIC_REPLY[Math.floor(Math.random() * PUBLIC_REPLY.length)];
  await replyToComment(value.id, reply);
}

async function handleMessage(event) {
  const myId = process.env.IG_USER_ID;
  const msg = event.message;
  if (!msg || msg.is_echo || event.sender?.id === myId) return;

  const payload = msg.quick_reply?.payload || "";
  const keyword = payload.startsWith("KW:")
    ? payload.slice(3)
    : findKeyword(msg.text);
  if (!keyword || !KEYWORDS[keyword]) return; // conversa normal: o robô não se mete

  const userId = event.sender.id;
  const follows = await followsMe(userId);
  if (follows === false) {
    await sendMessage(userId, notFollowingYet(keyword));
  } else {
    // true, ou null se a API falhar (na dúvida, entrega)
    await sendMessage(userId, deliver(KEYWORDS[keyword]));
  }
}

export async function POST(request) {
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-hub-signature-256"))) {
    return new Response("assinatura inválida", { status: 401 });
  }
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response("ok", { status: 200 });
  }

  const jobs = [];
  for (const entry of body.entry || []) {
    for (const change of entry.changes || []) {
      if (change.field === "comments") jobs.push(handleComment(change.value));
    }
    for (const event of entry.messaging || []) {
      jobs.push(handleMessage(event));
    }
  }
  await Promise.allSettled(jobs);
  return new Response("ok", { status: 200 });
}
