document.addEventListener("DOMContentLoaded", () => {
  const usuario = JSON.parse(sessionStorage.getItem("usuario"));
  const logueado = Boolean(usuario);

  
  const enPages = window.location.pathname.includes("/pages/");

  
  const base = enPages ? ".." : ".";

  const navHTML = `
    <header class="main-header">
      <div class="header-flex">
        <div class="logo">
          <a href="${base}/index.html">
            <img src="${base}/assets/img/logoL.jpeg" alt="Distribuidora Luna">
          </a>
        </div>
        <nav class="navbar">
          <ul>
            <li><a href="${base}/index.html">Inicio</a></li>
            <li><a href="${logueado ? base + '/pages/productos.html' : base + '/pages/login.html'}">Productos</a></li>
            <li><a href="${logueado ? base + '/pages/carrito.html' : base + '/pages/login.html'}">Carrito</a></li>
            <li><a href="https://maps.app.goo.gl/uBxiRL9WErmYsEJV6" target="_blank">Ubicación 📍</a></li>
            ${
              logueado
                ? '<li><a href="#" id="logoutBtn">Cerrar sesión</a></li>'
                : `<li><a href="${base}/pages/registro.html">Registrarse</a></li>`
            }
          </ul>
        </nav>
        <a href="${logueado ? base + '/pages/carrito.html' : base + '/pages/login.html'}" class="btn-carrito">
          🛒 Carrito <span id="carritoCantidad">(0)</span>
        </a>
      </div>
    </header>
  `;

  const contenedor = document.getElementById("navbar");
  if (contenedor) {
    contenedor.innerHTML = navHTML;

   
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sessionStorage.removeItem("usuario");
        alert("👋 Sesión cerrada correctamente");
        window.location.href = `${base}/pages/login.html`;
      });
    }

   
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contador = document.getElementById("carritoCantidad");
    if (contador) {
      contador.textContent = `(${totalItems})`;
    }
  }
});
