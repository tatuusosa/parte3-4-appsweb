document.addEventListener("DOMContentLoaded", () => {
  const listaProductos = document.getElementById("listaProductos");
  const buscador = document.getElementById("buscador");
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let productos = [];

  
  fetch("../assets/data/productos.json")
    .then(res => res.json())
    .then(data => {
      productos = Object.values(data).flat(); 
      renderProductos(productos);
    })
    .catch(err => {
      console.error(" Error cargando productos.json:", err);
      listaProductos.innerHTML = "<p>Error al cargar los productos.</p>";
    });

 
  function renderProductos(productosMostrar) {
    listaProductos.innerHTML = "";

    productosMostrar.forEach(p => {
      const card = document.createElement("div");
      card.classList.add("producto");

      card.innerHTML = `
        <img src="${p.imagen}" alt="${p.titulo}" />
        <h3>${p.titulo}</h3>
        <p class="descripcion">${p.descripcion}</p>
        <span class="precio">${p.precio}</span>

        <input type="number" min="1" value="1" class="cantidad-input" style="margin: 10px 0; width: 60px;" />

        <button class="btn-agregar">Agregar</button>
      `;

      listaProductos.appendChild(card);
    });
  }

  
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar")) {
      const card = e.target.closest(".producto");
      const titulo = card.querySelector("h3").textContent;
      const descripcion = card.querySelector(".descripcion").textContent;
      const precio = parseFloat(card.querySelector(".precio").textContent);
      const imagen = card.querySelector("img").getAttribute("src");
      const cantidad = parseInt(card.querySelector(".cantidad-input").value) || 1;

      const existente = carrito.find(p => p.titulo === titulo);
      if (existente) {
        existente.cantidad += cantidad;
      } else {
        carrito.push({ titulo, descripcion, precio, imagen, cantidad });
      }

      localStorage.setItem("carrito", JSON.stringify(carrito));
      mostrarMensajeAgregado();
      actualizarContadorCarrito();
    }
  });

  if (buscador) {
    buscador.addEventListener("input", () => {
      const texto = buscador.value.toLowerCase();
      const filtrados = productos.filter(p =>
        p.titulo.toLowerCase().includes(texto) ||
        p.descripcion.toLowerCase().includes(texto)
      );
      renderProductos(filtrados);
    });
  }

  
  function actualizarContadorCarrito() {
    const contador = document.getElementById("carritoCantidad");
    if (!contador) return;
    const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.textContent = `(${total})`;
  }

 
  function mostrarMensajeAgregado() {
    const mensaje = document.getElementById("mensajeAgregado");
    if (!mensaje) return;
    mensaje.style.display = "block";
    setTimeout(() => mensaje.style.display = "none", 1500);
  }

  actualizarContadorCarrito();
});
