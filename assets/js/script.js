if (window.location.pathname.includes("carrito.html")) {
  console.log("🛒 Script global desactivado en carrito.html");
} else {

  
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar")) {
      e.preventDefault();

      const producto = e.target.closest(".producto");
      if (!producto) return;

      const infoProducto = {
        titulo: producto.querySelector("h3").textContent,
        precio: parseFloat(producto.querySelector(".precio").textContent),
        cantidad: 1,
      };

      const existe = carrito.find(p => p.titulo === infoProducto.titulo);
      if (existe) {
        existe.cantidad++;
      } else {
        carrito.push(infoProducto);
      }

      localStorage.setItem("carrito", JSON.stringify(carrito));
      mostrarMensajeAgregado();
      actualizarContadorCarrito();
    }
  });

  
  function mostrarMensajeAgregado() {
    const mensaje = document.getElementById("mensajeAgregado");
    if (mensaje) {
      mensaje.style.display = "block";
      setTimeout(() => mensaje.style.display = "none", 1500);
    }
  }

  
  function actualizarContadorCarrito() {
    const contador = document.getElementById("carritoCantidad");
    if (!contador) return;
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.textContent = `(${totalItems})`;
  }

  actualizarContadorCarrito();

  
  const buscador = document.getElementById("buscador");
  const listaProductos = document.getElementById("listaProductos");

  if (buscador && listaProductos) {
    buscador.addEventListener("input", () => {
      const texto = buscador.value.toLowerCase();
      const productos = listaProductos.querySelectorAll(".producto");

      productos.forEach(prod => {
        const titulo = prod.querySelector("h3").textContent.toLowerCase();
        prod.style.display = titulo.includes(texto) ? "block" : "none";
      });
    });
  }

 
  const carritoPopup = document.getElementById("carritoPopup");
  const cerrarCarritoPopup = document.getElementById("cerrarCarritoPopup");
  const popupTablaCarrito = document.getElementById("popupTablaCarrito");
  const popupTotal = document.getElementById("popupTotal");
  const popupFactura = document.getElementById("popupFactura");

  document.querySelectorAll(".btn-carrito").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      if (!carritoPopup) return;
      actualizarPopupCarrito();
      carritoPopup.classList.add("open");
    });
  });

  if (cerrarCarritoPopup) {
    cerrarCarritoPopup.addEventListener("click", () => {
      carritoPopup.classList.remove("open");
    });
  }

  function actualizarPopupCarrito() {
    if (!popupTablaCarrito) return;
    popupTablaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((p, i) => {
      const subtotal = p.precio * p.cantidad;
      total += subtotal;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.titulo}</td>
        <td>$${p.precio}</td>
        <td>
          <button class="cantidad-btn" onclick="modificarCantidadPopup(${i}, -1)">-</button>
          ${p.cantidad}
          <button class="cantidad-btn" onclick="modificarCantidadPopup(${i}, 1)">+</button>
        </td>
        <td>$${subtotal}</td>
        <td><button class="eliminar-btn" onclick="eliminarProductoPopup(${i})">❌</button></td>
      `;
      popupTablaCarrito.appendChild(row);
    });

    popupTotal.textContent = total.toFixed(2);
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }

  window.modificarCantidadPopup = function(i, cambio) {
    carrito[i].cantidad += cambio;
    if (carrito[i].cantidad < 1) carrito[i].cantidad = 1;
    actualizarPopupCarrito();
  }

  window.eliminarProductoPopup = function(i) {
    carrito.splice(i, 1);
    actualizarPopupCarrito();
  }

 
  if (popupFactura) {
  popupFactura.addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const fecha = new Date().toLocaleString();
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const nombreCliente = usuario?.nombre || "_________";

    
    const logoPath = "../assets/img/logoL.jpeg";
    const img = new Image();
    img.src = logoPath;

    img.onload = () => {
     
      doc.addImage(img, "JPEG", 160, 10, 30, 30);

      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Distribuidora Luna", 20, 20);

      doc.setFontSize(13);
      doc.setFont("helvetica", "normal");
      doc.text("🧾 Boleta de Compra", 20, 30);
      doc.text(`Cliente: ${nombreCliente}`, 20, 38);
      doc.text(`Emitido: ${fecha}`, 20, 44);


      let y = 58;
      let total = 0;

      carrito.forEach((p, index) => {
        const subtotal = p.precio * p.cantidad;
        total += subtotal;

        doc.text(`${index + 1}. ${p.titulo}`, 20, y);
        doc.text(`Cant: ${p.cantidad} x $${p.precio}`, 120, y);
        doc.text(`= $${subtotal.toFixed(2)}`, 170, y, { align: 'right' });
        y += 8;
      });

      doc.line(20, y + 2, 190, y + 2);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(`TOTAL: $${total.toFixed(2)}`, 170, y + 10, { align: 'right' });

      // 📱 WhatsApp contacto
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text("📱 Para coordinar el pago, escribinos por WhatsApp:", 20, y + 22);
      doc.setTextColor(9, 57, 209); // azul
      doc.textWithLink("👉 https://wa.me/543549528413", 20, y + 30, {
        url: "https://wa.me/543549528413"
      });

      doc.setTextColor(0, 0, 0); // volver a negro

      doc.save("Boleta_Distribuidora_Luna.pdf");
    };

    img.onerror = () => {
      alert("❌ Error al cargar el logo. Verificá la ruta.");
    };
  });
}

  }
