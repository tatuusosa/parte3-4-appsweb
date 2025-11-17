document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formRegistro");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

   
    if (!nombre || !email || !password) {
      alert("⚠️ Todos los campos son obligatorios.");
      return;
    }

    
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    
    const existe = usuarios.find(u => u.email === email);
    if (existe) {
      alert("❌ Este correo ya está registrado. Iniciá sesión.");
      return;
    }

   
    usuarios.push({ nombre, email, password });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("✅ ¡Registro exitoso! Iniciá sesión.");
    
    
    window.location.href = "./login.html";
  });
});
