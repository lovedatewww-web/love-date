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

res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
res.setHeader("Access-Control-Allow-Headers", "Content-Type");

if (req.method === "OPTIONS") {
  res.writeHead(204);
  return res.end();
}  

if (req.method === "POST") {

let body = "";

req.on("data", chunk => {
  body += chunk;
});

req.on("end", async () => {

  let data = JSON.parse(body);

  await sendTelegram(data.message);

  res.writeHead(200);
  res.end("OK");

});
} else {

res.writeHead(200);
res.end("Server works");
}

});

server.listen(3000, () => {
console.log("Server started");
});
