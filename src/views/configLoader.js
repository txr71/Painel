async function loadConfig() {
  const res = await fetch("/config");
  const config = await res.json();
  window.API_URL = config.API_URL;

  loadLeads(); // chama após carregar API_URL
}

loadConfig();
