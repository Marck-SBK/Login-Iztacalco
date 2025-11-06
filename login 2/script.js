document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("errorMsg");

  // Validar que tenga exactamente 10 dígitos numéricos
  if (!/^\d{10}$/.test(password)) {
    errorMsg.textContent = "La contraseña debe tener exactamente 10 dígitos numéricos.";
    return;
  }

  errorMsg.textContent = "";
  alert("Inicio de sesión exitoso ✅");
  // Aquí puedes agregar redirección o validación con servidor
});
