const BOT_TOKEN = "9190705931:AAGt1A6LPA9HMtT0pUSa7b1ie0POxj1eNDs";
const CHAT_ID = "9242929228";

async function sendTelegram(message){

const url =
https://api.telegram.org/bot${BOT_TOKEN}/sendMessage;

await fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
chat_id:CHAT_ID,
text:message
})
});

}

sendTelegram("Бот подключен ❤️");
