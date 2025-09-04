// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, MessageMedia } = require('whatsapp-web.js');
const fs = require('fs');

const client = new Client();

client.on('qr', qr => qrcode.generate(qr, { small: true }));
client.on('ready', () => console.log('Tudo certo! WhatsApp conectado.'));
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms));

// ================== Arquivo de STOP manual ==================
const STOP_FILE = './stopped.json';
let manualStop = [];
if (fs.existsSync(STOP_FILE)) {
  manualStop = JSON.parse(fs.readFileSync(STOP_FILE, 'utf-8'));
}
function saveStopList() {
  fs.writeFileSync(STOP_FILE, JSON.stringify(manualStop, null, 2));
}

// ================== Arquivo de DONE permanente ==================
const DONE_FILE = './done.json';
let doneList = [];
if (fs.existsSync(DONE_FILE)) {
  doneList = JSON.parse(fs.readFileSync(DONE_FILE, 'utf-8'));
}
function saveDoneList() {
  fs.writeFileSync(DONE_FILE, JSON.stringify(doneList, null, 2));
}

// ================== Estados ==================
const STATES = {
  INIT: -1,
  WAIT1: 1,
  WAIT2: 2,
  WAIT3: 3,
  DONE: 4,
  BUSY: -99
};

const conversationState = {};
const alreadyReplied = {};
const sendingSet = new Set();

// ================== Lógica principal ==================
client.on('message', async msg => {
  const chatId = msg.from;

  // se já terminou, nunca mais responde
  if (doneList.includes(chatId)) return;

  // se está na lista de STOP, ignora
  if (manualStop.includes(chatId)) return;
  if (!chatId.endsWith('@c.us')) return;

  // parar manualmente se você mandar msg no chat
  if (msg.fromMe && !sendingSet.has(chatId)) {
    if (!manualStop.includes(chatId)) {
      manualStop.push(chatId);
      saveStopList();
      console.log(`⚠️ Bot desligado manualmente para o chat ${chatId}`);
    }
    return;
  }

  if (conversationState[chatId] === STATES.BUSY) return;
  if (conversationState[chatId] === undefined) conversationState[chatId] = STATES.INIT;

  const chat = await msg.getChat();

  const gatilho = /(menu|Menu|dia|tarde|noite|oi|Oi|Olá|olá|ola|Ola|Carol)/i.test(msg.body);

  // ===== Etapa 0 =====
  if (conversationState[chatId] === STATES.INIT) {
    if (!gatilho) return;

    conversationState[chatId] = STATES.BUSY;
    sendingSet.add(chatId);

    await delay(11000 + 3000);
    await chat.sendStateTyping();
    await delay(6000 + 3000);
    await client.sendMessage(chatId, 'Olaa amor');

    await delay(1000 + 3000);
    await chat.sendStateTyping();
    await delay(11000 + 3000);
    await client.sendMessage(chatId, 'sou brasileira, mas estou a viver em Lisboa aqui em Portugal agora... E tu, amor, és de onde?');

    conversationState[chatId] = STATES.WAIT1;
    alreadyReplied[chatId] = false;
    sendingSet.delete(chatId);
    return;
  }

  // ===== Etapa 1 =====
  if (conversationState[chatId] === STATES.WAIT1) {
    if (alreadyReplied[chatId]) return;
    alreadyReplied[chatId] = true;

    conversationState[chatId] = STATES.BUSY;
    sendingSet.add(chatId);

    await delay(5000 + 3000);
    await chat.sendStateTyping();
    await delay(3000 + 3000);
    await client.sendMessage(chatId, 'que legall amor');

    await delay(1500 + 3000);
    await chat.sendStateTyping();
    await delay(16000 + 3000);
    await client.sendMessage(chatId, 'entãoo amor, estou a morar em Lisboa faz uns 10 meses, só que está um bocadinho complicado, porque estou a morar sozinha, e além de, eu trabalho nos fins de semana em restaurantes');

    await delay(1100 + 3000);
    await chat.sendStateTyping();
    await delay(2000 + 3000);
    await client.sendMessage(chatId, 'e tu?');

    conversationState[chatId] = STATES.WAIT2;
    alreadyReplied[chatId] = false;
    sendingSet.delete(chatId);
    return;
  }

  // ===== Etapa 2 =====
  if (conversationState[chatId] === STATES.WAIT2) {
    if (alreadyReplied[chatId]) return;
    alreadyReplied[chatId] = true;

    conversationState[chatId] = STATES.BUSY;
    sendingSet.add(chatId);

    await delay(7000 + 3000);
    await chat.sendStateTyping();
    await delay(3000 + 3000);
    await client.sendMessage(chatId, 'entendii meu amor, que bomm');

    await delay(2000 + 3000);
    await chat.sendStateTyping();
    await delay(6000 + 3000);
    await client.sendMessage(chatId, 'amor eu estou a estudar enfermagem aqui na universidade e tenho 24 anos🥰');

    await delay(2000 + 3000);
    await chat.sendStateTyping();
    await delay(16000 + 3000);
    await client.sendMessage(chatId, 'amor e tambem, para me ajudar um bocadinho a manter-me, estou a vender várias fotos è videos meus completamente nua… são mais de 50 fotos e 20 vídeos🥰');

    await delay(1000 + 3000);
    await chat.sendStateTyping();
    await delay(4000 + 3000);
    await client.sendMessage(chatId, 'posso mandar algumas previas?');

    conversationState[chatId] = STATES.WAIT3;
    alreadyReplied[chatId] = false;
    sendingSet.delete(chatId);
    return;
  }

  // ===== Etapa 3 =====
  if (conversationState[chatId] === STATES.WAIT3) {
    if (alreadyReplied[chatId]) return;
    alreadyReplied[chatId] = true;

    conversationState[chatId] = STATES.BUSY;
    sendingSet.add(chatId);

    const imagens = [
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/im1.jpeg',
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/im2.jpeg',
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/im3.jpeg',
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/im4.jpeg',
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/im5.jpeg',
      'C:/Users/eusouodarius/Pictures/zPACKS/PAC MOD3/PREVIAS/vd1.mp4'
    ];

    for (const img of imagens) {
      await delay(5000 + 3000);
      await chat.sendStateTyping();
      await delay(5000 + 3000);
      const media = MessageMedia.fromFilePath(img);
      await client.sendMessage(chatId, media);
    }

    await delay(6000 + 3000);
    await chat.sendStateTyping();
    await delay(11000 + 3000);
    await client.sendMessage(chatId, 'eu peço somente 25 euros amor, por tudoo, mais de 50 fotos e 20 vídeos totalmente nua e bem gostosa, ate a masturbar me, e vou sempre a mandar mais e conversar contigo💖');

    await delay(1000 + 3000);
    await chat.sendStateTyping();
    await delay(4000 + 3000);
    await client.sendMessage(chatId, 'prometo que vais gostar');

    await delay(1000 + 3000);
    await chat.sendStateTyping();
    await delay(4000 + 3000);
    await client.sendMessage(chatId, 'e vais ajudar me muitoo');

    // finaliza permanentemente
    conversationState[chatId] = STATES.DONE;
    sendingSet.delete(chatId);

    if (!doneList.includes(chatId)) {
      doneList.push(chatId);
      saveDoneList();
    }
    return;
  }
});
