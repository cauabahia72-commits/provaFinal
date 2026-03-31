const SUPABASE_URL = "https://vlpbkccicmhqvkvncdyo.supabase.co";
const SUPABASE_KEY = "sb_publishable_pBjpuYXRdg-pu1j196yJDA_nmFQb0Ew";

const form = document.getElementById("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const celular = document.getElementById("celular").value;
  const email = document.getElementById("email").value;

  await fetch(`${SUPABASE_URL}/rest/v1/pacientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    },
    body: JSON.stringify({ nome, celular, email })
  });

  alert("Paciente cadastrado!");
});