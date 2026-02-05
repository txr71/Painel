const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

// MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("Conectado ao MongoDB"))
  .catch(err => console.error("Erro ao conectar ao MongoDB:", err));

// FRONT-END (src/views)
app.use(express.static(path.join(__dirname, "src", "views")));

// fallback para index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "src", "views", "index.html"));
});

// ROTA DE CONFIG
app.get("/config", (req, res) => {
  res.json({
    API_URL: process.env.API_URL || "/leads"
  });
});

// Rotas da API
const leadRoutes = require("./src/routes/routeLead");
app.use("/leads", leadRoutes);

// Servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
