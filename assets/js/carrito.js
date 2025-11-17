document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenedorCarrito");
  const totalCarrito = document.getElementById("totalCarrito");
  const btnVaciar = document.getElementById("vaciarCarrito");
  const btnDescargar = document.getElementById("descargarPDF");

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  function renderCarrito() {
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
      contenedor.innerHTML = "<p style='text-align:center; width:100%'>El carrito está vacío</p>";
      totalCarrito.textContent = "";
      return;
    }

    carrito.forEach((producto, index) => {
      const item = document.createElement("div");
      item.classList.add("producto");

      item.innerHTML = `
        <img src="../${producto.imagen}" alt="${producto.titulo}">
        <h3>${producto.titulo}</h3>
        <p class="descripcion">${producto.descripcion}</p>
        <span class="precio">$${producto.precio}</span>
        <div style="margin: 10px 0;">
          <button class="btn-restar" data-index="${index}">-</button>
          <span style="margin: 0 10px;"><strong>${producto.cantidad}</strong></span>
          <button class="btn-sumar" data-index="${index}">+</button>
        </div>
        <button class="btn-eliminar" data-index="${index}" style="margin-top: 10px; background: var(--color-acento); color: white; border: none; padding: 8px 12px; border-radius: 6px;">Eliminar</button>
      `;

      contenedor.appendChild(item);
    });

    calcularTotal();
    guardarCarrito();
  }

  function calcularTotal() {
    const total = carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
    totalCarrito.textContent = `Total: $${total.toFixed(2)}`;
  }

  function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));

    const contador = document.getElementById("carritoCantidad");
    const totalItems = carrito.reduce((sum, p) => sum + p.cantidad, 0);
    if (contador) contador.textContent = `(${totalItems})`;
  }

  contenedor.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if (e.target.classList.contains("btn-sumar")) {
      carrito[index].cantidad += 1;
    }

    if (e.target.classList.contains("btn-restar")) {
      carrito[index].cantidad -= 1;
      if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
      }
    }

    if (e.target.classList.contains("btn-eliminar")) {
      carrito.splice(index, 1);
    }

    renderCarrito();
  });

  btnVaciar.addEventListener("click", () => {
    if (confirm("¿Seguro que querés vaciar el carrito?")) {
      carrito = [];
      renderCarrito();
    }
  });

  // ==========================
  //    PDF CORREGIDO AQUÍ
  // ==========================

  btnDescargar.addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ compress: true });

    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const nombreCliente = usuario?.nombre || "_________";
    const fecha = new Date().toLocaleString();
    const total = carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);

    const logo = new Image();
    logo.src = "../assets/img/logoL.jpeg";

    logo.onload = () => {
      doc.addImage(logo, "JPEG", 160, 10, 30, 30);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Distribuidora Luna", 20, 20, { encoding: "WinAnsiEncoding" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(13);
      doc.text("Boleta de Compra", 20, 30, { encoding: "WinAnsiEncoding" });
      doc.text(`Cliente: ${nombreCliente}`, 20, 38, { encoding: "WinAnsiEncoding" });
      doc.text(`Emitido: ${fecha}`, 20, 46, { encoding: "WinAnsiEncoding" });
      doc.line(20, 50, 190, 50);

      let y = 60;

      if (carrito.length === 0) {
        doc.text("El carrito está vacío", 20, y);
      } else {
        carrito.forEach((p, i) => {
          const subtotal = p.precio * p.cantidad;

          doc.text(`${i + 1}. ${p.titulo}`, 20, y);
          doc.text(`Cant: ${p.cantidad} x $${p.precio}`, 120, y);
          doc.text(`= $${subtotal.toFixed(2)}`, 170, y, { align: "right" });
          y += 10;
        });

        doc.line(20, y, 190, y);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        doc.text(`TOTAL: $${total.toFixed(2)}`, 170, y + 10, { align: "right" });

        y += 25;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.text("Para coordinar el pago, escribinos por WhatsApp:", 20, y);

        doc.setTextColor(9, 57, 209);
        doc.textWithLink("https://wa.me/543549528413", 20, y + 10, {
          url: "https://wa.me/543549528413"
        });

        doc.setTextColor(0, 0, 0);
      }

      doc.save("boleta-distribuidora-luna.pdf");
    };

    logo.onerror = () => {
      alert("No se pudo cargar el logo. Revisá la ruta.");
    };
  });

  renderCarrito();
});
