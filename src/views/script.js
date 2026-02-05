const leadList = document.getElementById("leadList");
const leadDetails = document.getElementById("leadDetails");

async function loadLeads() {
  try {
    const res = await fetch(window.API_URL);  // /leads
    const leads = await res.json();

    leadList.innerHTML = "";

    leads.forEach(lead => {
      const li = document.createElement("li");
      li.className = `lead-${lead.classificacao}`;

      li.innerHTML = `
        <div class="lead-title">
          <strong>${lead.nome}</strong>
          <span class="lead-status">${lead.classificacao}</span>
        </div>
        <div class="lead-sub">${lead.telefone || "Sem telefone"} • ${lead.email || "Sem email"}</div>
      `;

      li.onclick = () => loadLeadDetails(lead._id);
      leadList.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao carregar os leads:", error);
  }
}

async function loadLeadDetails(id) {
  try {
    const res = await fetch(`${window.API_URL}/${id}`);
    const lead = await res.json();

    leadDetails.innerHTML = `
      <div class="lead-card">
        <div class="detail"><strong>Nome:</strong> ${lead.nome}</div>
        <div class="detail"><strong>Telefone:</strong> ${lead.telefone}</div>
        <div class="detail"><strong>WhatsApp:</strong> ${lead.whatsapp || "—"}</div>
        <div class="detail"><strong>CEP:</strong> ${lead.cep}</div>
        <div class="detail"><strong>Renda:</strong> ${lead.renda}</div>
        <div class="detail"><strong>Restrição:</strong> ${lead.restricao}</div>
        <div class="detail"><strong>Valor Desejado:</strong> ${lead.valorDesejado}</div>
        <div class="detail"><strong>CPF:</strong> ${lead.cpf}</div>
        <div class="detail"><strong>Email:</strong> ${lead.email}</div>
        <div class="detail"><strong>Classificação:</strong> ${lead.classificacao}</div>
        <div class="detail"><strong>Justificativa:</strong> ${lead.justificativa}</div>

        <button onclick="deleteLead('${lead._id}')">Excluir Lead</button>
      </div>
    `;
  } catch (error) {
    console.error("Erro ao carregar os detalhes do lead:", error);
  }
}

async function deleteLead(id) {
  if (!confirm("Deseja realmente excluir este lead?")) return;

  try {
    await fetch(`${window.API_URL}/${id}`, { method: "DELETE" });
    leadDetails.innerHTML = "<p>Lead excluído com sucesso.</p>";
    loadLeads();
  } catch (error) {
    console.error("Erro ao excluir o lead:", error);
  }
}
