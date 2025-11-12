const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let messages = [];

app.get("/", (req, res) => {
  res.send("Сервер работает!");
});

app.get("/messages", (req, res) => {
  res.json(messages.slice(-50)); // последние 50 сообщений
});

app.post("/send", (req, res) => {
  const { username, nickname, message } = req.body;
  if (!username || !message) return res.status(400).send("Ошибка");
  messages.push({ username, nickname, message, time: Date.now() });
  res.sendStatus(200);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Сервер запущен на порту", port));