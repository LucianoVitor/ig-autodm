// Palavras-chave de cada post.
// Pra um post novo: adicione um bloco aqui, faça commit e a Vercel publica sozinha.
//
// palavra: o que a pessoa comenta (sem acento, maiúscula ou minúscula, tanto faz)
// titulo:  aparece na mensagem de entrega
// links:   o que a pessoa recebe depois de seguir

export const KEYWORDS = {
  // palavra só pra testar o robô
  ROBOTESTE: {
    titulo: "teste do robô",
    links: [["Site do Luciano", "https://lucianovitordev.vercel.app"]],
  },

  AGENTES: {
    titulo: "4 ferramentas pra rodar vários agentes ao mesmo tempo",
    links: [
      ["Worktrunk", "https://github.com/max-sixty/worktrunk"],
      ["Orca", "https://github.com/stablyai/orca"],
      ["Plannotator", "https://github.com/backnotprop/plannotator"],
      ["agent-browser", "https://github.com/vercel-labs/agent-browser"],
    ],
  },
};
