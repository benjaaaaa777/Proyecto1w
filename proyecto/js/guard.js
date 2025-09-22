// Si alguien intenta entrar a love.html sin pasar por el login:
document.addEventListener("DOMContentLoaded", () => {
  const ok = localStorage.getItem("auth_ok") === "1";
  if (!ok) {
    window.location.replace("index.html");
  }
});
