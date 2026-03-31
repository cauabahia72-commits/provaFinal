const SUPABASE_URL = "https://vlpbkccicmhqvkvncdyo.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZscGJrY2NpY21ocXZrdm5jZHlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NzUzNzYsImV4cCI6MjA5MDU1MTM3Nn0._4_Y7w8O7SNdjAYxG17Jl934NjvQ2EYYmlzc3iVoXXw";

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