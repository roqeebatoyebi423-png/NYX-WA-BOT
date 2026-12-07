// NYX Telegram pairing bridge
// Telegram is used only to submit the WhatsApp phone number and receive the pairing code.
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const { spawn } = require('child_process');
const path = require('path');

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token || token === 'PASTE_YOUR_TELEGRAM_BOT_TOKEN_HERE') {
  console.error('NYX setup: add TELEGRAM_BOT_TOKEN to your .env file before starting.');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });
const allowedChatId = process.env.TELEGRAM_ALLOWED_CHAT_ID?.trim();
const child = spawn(process.execPath, [path.join(__dirname, 'index.js')], {
  cwd: __dirname,
  stdio: ['pipe', 'pipe', 'pipe'],
  env: process.env
});

let lastChatId = null;
let outputBuffer = '';
let pairingRequestedBy = null;
let pairingCodeSent = false;

function permitted(chatId) {
  return !allowedChatId || String(chatId) === allowedChatId;
}

function sendToOwner(message) {
  if (!lastChatId) return;
  bot.sendMessage(lastChatId, message).catch(err => console.error('Telegram send error:', err.message));
}

child.stdout.on('data', chunk => {
  const text = chunk.toString();
  process.stdout.write(text);
  outputBuffer = (outputBuffer + text).slice(-12000);

  if (!pairingRequestedBy || pairingCodeSent) return;

  // Baileys pairing codes are eight alphanumeric characters. Prefer a labelled code
  // when the original launcher prints one, otherwise accept a standalone 8-char code.
  const labelled = outputBuffer.match(/(?:pairing\s*code|kode\s*pairing|pairing\s*[:：])\s*([A-Z0-9]{4,8}-?[A-Z0-9]{0,4})/i);
  const standalone = outputBuffer.match(/\b([A-Z0-9]{4}-?[A-Z0-9]{4})\b/);
  const match = labelled || standalone;
  if (match) {
    pairingCodeSent = true;
    sendToOwner(`NYX WhatsApp pairing code: ${match[1]}\nEnter this code in WhatsApp on your phone under Linked devices → Link with phone number.`);
  }
});

child.stderr.on('data', chunk => {
  const text = chunk.toString();
  process.stderr.write(text);
  if (/error|fatal|exception/i.test(text)) sendToOwner(`NYX startup message:\n${text.slice(0, 2500)}`);
});

child.on('exit', (code, signal) => {
  console.error(`NYX WhatsApp process exited (code=${code}, signal=${signal || 'none'}).`);
  sendToOwner(`NYX WhatsApp process stopped (code ${code ?? 'unknown'}). Check the Wispbyte console.`);
});

bot.onText(/^\/start(?:@\w+)?$/, async msg => {
  const chatId = msg.chat.id;
  if (!permitted(chatId)) return bot.sendMessage(chatId, 'This NYX pairing bot is private.');
  lastChatId = chatId;
  await bot.sendMessage(chatId,
    '🌙 NYX pairing is ready.\n\nSend /pair followed by your WhatsApp number, including country code, with digits only.\nExample: /pair 2348012345678\n\nDo not send your WhatsApp verification code or password.'
  );
});

bot.onText(/^\/pair(?:@\w+)?\s+([+\d\s()-]+)$/i, async (msg, match) => {
  const chatId = msg.chat.id;
  if (!permitted(chatId)) return bot.sendMessage(chatId, 'This NYX pairing bot is private.');
  const phone = match[1].replace(/\D/g, '');
  if (phone.length < 10 || phone.length > 15) {
    return bot.sendMessage(chatId, 'That number does not look valid. Include your country code, for example: /pair 2348012345678');
  }
  if (!child.stdin.writable || child.killed) {
    return bot.sendMessage(chatId, 'The NYX WhatsApp process is not running. Check the Wispbyte console.');
  }
  lastChatId = chatId;
  pairingRequestedBy = chatId;
  pairingCodeSent = false;
  outputBuffer = '';
  child.stdin.write(phone + '\n');
  await bot.sendMessage(chatId, '📲 Number received. NYX is requesting your WhatsApp pairing code. Please wait…');
});

bot.on('polling_error', err => console.error('Telegram polling error:', err.message));
process.on('SIGTERM', () => { child.kill('SIGTERM'); bot.stopPolling(); });
process.on('SIGINT', () => { child.kill('SIGINT'); bot.stopPolling(); });

console.log('NYX Telegram pairing bridge is running. Open your Telegram bot and send /start.');
