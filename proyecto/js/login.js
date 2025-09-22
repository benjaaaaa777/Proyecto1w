// Credenciales solicitadas
const VALID_USER = "mpiaco";
const VALID_PASS = "1913";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const error = document.getElementById("error");
  const userInput = document.getElementById("username");
  const passInput = document.getElementById("password");
  const contadorEl = document.getElementById("contador"); // <-- span en index.html

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = userInput.value.trim();
    const p = passInput.value;

    if (u === VALID_USER && p === VALID_PASS) {
      // Marcamos acceso OK
      localStorage.setItem("auth_ok", "1");

      // 🔹 Incrementamos el contador en CountAPI
      fetch("https://api.countapi.xyz/hit/proyecto/login")
        .then(res => res.json())
        .then(data => {
          if (contadorEl) {
            contadorEl.textContent = data.value; // Muestra el número en el login
          }
          // Redirigimos después de actualizar
          window.location.href = "love.html";
        })
        .catch(err => {
          console.error("Error con el contador:", err);
          // Incluso si falla, igual redirigimos
          window.location.href = "love.html";
        });

    } else {
      error.hidden = false;
      error.textContent = "Usuario o contraseña incorrectos.";
      passInput.value = "";
      passInput.focus();
    }
  });
});
