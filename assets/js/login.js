document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formLogin");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const user = usuarios.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("❌ Correo o contraseña incorrectos");
      return;
    }

    
    sessionStorage.setItem("usuario", JSON.stringify(user));

    alert(`🎉 ¡Bienvenida ${user.nombre}!`);

    
    window.location.href = "../index.html";
  });
});
