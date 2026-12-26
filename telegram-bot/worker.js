const CHANNEL_URL = "https://t.me/oskuritov";

const START_TEXT = `Привет! Это Пульс.

Несколько важных моментов перед началом:

🔒 Никаких номеров банковских карт или платёжных данных приложение не требует. Для использования не нужно передавать такие данные.

💚 Пульс полностью бесплатный — без подписок, платных функций и скрытых платежей.

Пульс создаётся независимым автором. Буду благодарен за поддержку проекта — подпишитесь на канал, там публикуются новости, обновления и новые возможности приложения.`;

export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("Pulse Telegram bot is running.", { status: 200 });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const suppliedSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (!env.WEBHOOK_SECRET || suppliedSecret !== env.WEBHOOK_SECRET) {
      return new Response("Unauthorized", { status: 401 });
    }

    let update;
    try {
      update = await request.json();
    } catch {
      return new Response("Bad request", { status: 400 });
    }

    const message = update.message;
    const text = message?.text?.trim();
    if (!message?.chat?.id || !text || !/^\/(start|help)(?:@\w+)?(?:\s|$)/i.test(text)) {
      return new Response("OK");
    }

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: message.chat.id,
          text: START_TEXT,
          reply_markup: {
            inline_keyboard: [[{ text: "Подписаться на канал автора", url: CHANNEL_URL }]]
          },
          link_preview_options: { is_disabled: true }
        })
      }
    );

    if (!telegramResponse.ok) {
      return new Response("Telegram API error", { status: 502 });
    }
    return new Response("OK");
  }
};
