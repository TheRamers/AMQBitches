// ==UserScript==
// @name         Amq Bitches
// @namespace    Daijobi + Bartolominho
// @version      1.07
// @description  AutoSend Bitches to the Chat
// @author       TheRamers & Bartolominho
// @match        https://animemusicquiz.com/*
// @require      https://github.com/joske2865/AMQ-Scripts/raw/master/common/amqScriptInfo.js
// @downloadURL  https://github.com/TheRamers/AMQBitches/raw/refs/heads/main/AmqBitches.user.js
// @updateURL    https://github.com/TheRamers/AMQBitches/raw/refs/heads/main/AmqBitches.user.js
// ==/UserScript==

if (document.getElementById("loginPage")) return;

let loadInterval = setInterval(() => {
    if (document.getElementById("loadingScreen").classList.contains("hidden")) {
        setup();
        clearInterval(loadInterval);
    }
}, 500);

function sendChatMessage(message) {
    gameChat.$chatInputField.val(message);
    gameChat.sendMessage();
}
    // Não Mexer Acima
const comandos = {
    // Strike Witches
    501: "MisatoFukuenSaekoChibaKaoriNazukaMiyukiSawashiroRieTanakaMieSonozakiSakuraNogawaChiwaSaitoAmiKoshimizuMaiKadowakiErikaNakaiSaoriSeto",
    miyafuji: "Misato Fukuen",
    sakamoto: "Saeko Chiba,Saori Seto",
    lynne: "Kaori Nazuka",
    perrine: "Miyuki Sawashiro",
    minna: "Rie Tanaka",
    barkhorn: "Mie Sonozaki",
    erica: "Sakura Nogawa",
    lucchini: "Chiwa Saito",
    shirley: "Ami Koshimizu",
    sanya: "Mai Kadowaki",
    illu: "Erika Nakai",
    shizuka: "Aya Uchida",
    g501: "Dai 501 Tougou Sentou Koukuu-dan Aya Uchida",
    // Brave Witches
    502: "AiKakumaRieSuegaraRieMurakawaNatsumiTakamoriKayoIshidaYumiHaraHarukaTeruiMarinMizutaniHiromiIgarashiRinaSatou",
    hikari: "Ai Kakuma",
    takami: "Rie Suegara",
    kanoo: "Rie Murakawa",
    nipa: "Natsumi Takamori",
    grafin: "Kayo Ishida",
    sasha: "Yumi Hara",
    george: "Haruka Terui",
    sadako: "Marin Mizutani",
    paula: "Hiromi Igarashi",
    gundula: "Rina Satou",
    // Luminous Witches
    luminouswitches: "MisakiYuukiKanaKonakaRioMamesakiRinoYoshikitaRyouMamiyaMinakoHosokawaMaiNarumiAmiAimotoSayakaTsuzuki",
    mana: "Misaki Yuuki",
    maria: "Kana Konaka",
    jo: "Rio Mamesaki",
    sylvie: "Rino Yoshikita",
    aila: "Ryou Mamiya",
    inorin: "Minako Hosokawa",
    ginny: "Mai Narumi",
    milasha: "Ami Aimoto",
    ellie: "Sayaka Tsuzuki",
    gracie: "Mikako Komatsu",
    // COCOA MUSIC JAPAN
    cocoa1:"LUMIST,RebelMora,MISUZU,Emma,E12,UN,lili,YURI,UNOT,E15,TATSUYA,miku,E21,Yomi,H/M,MINA,Emma,NAO,UNSAID,JUN3,EO2,AINA,NICO,NeNe,KII,Mizuki,Sana,HUMIHUMI",
    cocoa2:"RUMI,SHIRONEKO,Prototype-X,yokoimai,MikiInui,YOKO,YUTA,naho,YuMi,RiRi,nanakusa,Ayano,ARIA,Shino,naho,SHIHO,Ayano,RowAr,Elen,Nagi,R.S,Neru,Secret",
    cocoa3:"Itsuki,ShioriShinomiya,MioHayase,noise,KUKU",
  // Adicionar Mais Putas
};
    // Não Mexer Abaixo
function setup() {
    new Listener("game chat update", (payload) => {
        payload.messages.forEach((message) => {
            if (message.sender === selfName && message.message.startsWith("/")) {
                let comando = message.message.slice(1).toLowerCase();
                if (comandos.hasOwnProperty(comando)) {
                    sendChatMessage(comandos[comando]);
                }
            }
        });
    }).bindListener();
}
