const numero = document.getElementById("numero");
const btn = document.getElementById("btn");

const jogos = ["Minecraft", "Fortnite", "GTA V", "FIFA", "Free Fire"];

numero.style.fontSize = "30px";

btn.addEventListener("click", () => {
    numero.textContent = jogos[2];
});