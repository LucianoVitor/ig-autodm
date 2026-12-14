# ig-autodm

Meu "ManyChat" grátis para o @lucianovitordev.

1. Alguém comenta a palavra-chave do post (ex: `AGENTES`)
2. O robô responde no comentário e manda no direct: "me segue e toca no botão"
3. A pessoa toca em **Já te sigo ✅**
4. O robô confere na API se ela segue mesmo
   - segue: manda os links
   - não segue: pede pra seguir e tocar de novo

## Post novo

Edite `lib/keywords.js`, adicione a palavra e os links, faça commit. A Vercel publica sozinha.

## Variáveis de ambiente (Vercel)

| Nome | O que é |
|---|---|
| `IG_TOKEN` | Token de acesso do Instagram (gerado no app da Meta) |
| `IG_USER_ID` | ID da conta do Instagram |
| `APP_SECRET` | Chave secreta do app da Meta (Instagram) |
| `VERIFY_TOKEN` | Opcional. Texto de verificação do webhook (padrão: `lucianovitordev-autodm`) |

Webhook: `https://<projeto>.vercel.app/api/webhook`, campos `comments` e `messages`.

O token do Instagram dura 60 dias. Renove no painel do app da Meta antes de vencer.
