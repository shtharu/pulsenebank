# Pulse Telegram bot

Минимальный Cloudflare Worker для Telegram-бота @pulsnebankbot.
Отвечает приветствием на /start и /help. Токен бота хранится только в Cloudflare Secrets.

## 1. Создать Worker
1. В Cloudflare откройте Workers & Pages → Create → Worker.
2. Назовите его, например, `pulse-telegram-bot`.
3. Вставьте содержимое файла `worker.js` в редактор Worker и нажмите Deploy.

## 2. Добавить секреты
В Worker → Settings → Variables and Secrets добавьте:
- `BOT_TOKEN` — токен от @BotFather (тип Secret).
- `WEBHOOK_SECRET` — случайная строка из латинских букв и цифр длиной 32–64 символа (тип Secret).

Не публикуйте токен в GitHub и не отправляйте его в чат.

## 3. Подключить Telegram webhook
После Deploy скопируйте адрес Worker вида `https://pulse-telegram-bot.<account>.workers.dev`.
Замените значения и откройте в браузере следующий URL (токен подставляется локально, никому его не пересылайте):

```
https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=<WORKER_URL>&secret_token=<WEBHOOK_SECRET>
```

В ответ Telegram должен вернуть `{"ok":true,"result":true}`.

Проверка: откройте @pulsnebankbot и отправьте /start.

## Важно
- Worker отвечает только на /start и /help.
- Кнопка ведёт на https://t.me/oskuritov.
- Если бот ранее использовал webhook, новая команда setWebhook заменит его адрес.
