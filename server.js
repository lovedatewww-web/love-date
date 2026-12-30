const http = require("http");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

async function sendTelegram(message) {

const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;


await fetch(url, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
chat_id: CHAT_ID,
text: message
})
});

}

const server = http.createServer(async (req, res) => {

if (req.url === "/") {

await sendTelegram("Бот для свидания запущен ❤️");

res.writeHead(200);
res.end("OK");
}

});

server.listen(3000, () => {
console.log("Server started");
});
