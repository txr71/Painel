const express = require("express");
const router = express.Router();
const Lead = require("../models/Leads");

// Função para buscar todos os leads
async function getLeads(req, res) {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    console.error("Erro ao buscar leads:", err);
    res.status(500).json({ error: "Erro ao buscar leads" });
  }
}

// Função para buscar um lead específico pelo telefone
async function getLeadByPhone(req, res) {
  try {
    const lead = await Lead.findOne({ phone: req.params.phone });
    if (!lead) {
      return res.status(404).json({ error: "Lead não encontrado" });
    }
    res.json(lead);
  } catch (err) {
    console.error("Erro ao buscar lead pelo telefone:", err);
    res.status(500).json({ error: "Erro ao buscar lead pelo telefone" });
  }
}

// Função para contar o número de leads
async function getLeadsCount(req, res) {
  try {
    const total = await Lead.countDocuments();
    res.json({ total });
  } catch (err) {
    console.error("Erro ao contar os leads:", err);
    res.status(500).json({ error: "Erro ao contar os leads" });
  }
}

// Função para buscar um lead específico pelo ID
async function getLeadById(req, res) {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ error: "Lead não encontrado" });
    }
    res.json(lead);
  } catch (err) {
    console.error("Erro ao buscar lead pelo ID:", err);
    res.status(500).json({ error: "Erro ao buscar lead pelo ID" });
  }
}

// Função para excluir um lead
async function deleteLead(req, res) {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ error: "Lead não encontrado" });
    }
    res.json({ success: true });
  } catch (err) {
    console.error("Erro ao excluir lead:", err);
    res.status(500).json({ error: "Erro ao excluir lead" });
  }
}

// Definindo as rotas de API
router.get("/", getLeads); // Rota para buscar todos os leads
router.get("/phone/:phone", getLeadByPhone); // Rota para buscar lead por telefone
router.get("/stats/count", getLeadsCount); // Rota para contar leads
router.get("/:id", getLeadById); // Rota para buscar lead por ID
router.delete("/:id", deleteLead); // Rota para excluir um lead

module.exports = router;
