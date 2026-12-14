// Textos que o robô manda. Edite à vontade.

export const PUBLIC_REPLY = [
  "Te mandei no direct 📩",
  "Enviado no direct! 🚀",
  "Olha o direct 👀",
];

export function askToFollow(keyword) {
  return {
    text:
      "Opa! Que bom que curtiu 🙌\n\n" +
      "Pra receber os links, me segue aqui no perfil e depois toca no botão abaixo 👇",
    quick_replies: [
      { content_type: "text", title: "Já te sigo ✅", payload: `KW:${keyword}` },
    ],
  };
}

export function notFollowingYet(keyword) {
  return {
    text:
      "Ainda não te achei nos meus seguidores 👀\n\n" +
      "Segue o @lucianovitordev e toca no botão de novo que eu te mando na hora 👇",
    quick_replies: [
      { content_type: "text", title: "Pronto, segui ✅", payload: `KW:${keyword}` },
    ],
  };
}

export function deliver(entry) {
  const lista = entry.links.map(([nome, url]) => `🔗 ${nome}\n${url}`).join("\n\n");
  return {
    text:
      `Valeu por seguir! 🙏 Aqui está: ${entry.titulo}\n\n${lista}\n\n` +
      "Salva essa conversa pra não perder 📌",
  };
}
