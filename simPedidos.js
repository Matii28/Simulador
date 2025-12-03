const nombreCine = "Cine Córdoba Center";

let total = 0;
let continuar = true;
let carrito = [];

let productosCandy = [
  { id: 1, nombre: "Pochoclos chicos", precio: 3500 },
  { id: 2, nombre: "Pochoclos medianos", precio: 4200 },
  { id: 3, nombre: "Pochoclos grandes", precio: 5200 },
  { id: 4, nombre: "Gaseosa chica", precio: 2500 },
  { id: 5, nombre: "Gaseosa grande", precio: 3200 },
  { id: 6, nombre: "Agua mineral", precio: 2200 },
  { id: 7, nombre: "Nachos con queso", precio: 4800 },
  { id: 8, nombre: "Pancho clásico", precio: 3500 },
  { id: 9, nombre: "Combo pochoclos + gaseosa", precio: 7500 }
];

console.log("Simulador Candy Bar " + nombreCine);

function buscarProductoPorId(idBuscado) {
  for (let i = 0; i < productosCandy.length; i++) {
    if (productosCandy[i].id == idBuscado) {
      return productosCandy[i];
    }
  }
  return null;
}

function agregarProductoAlCarrito(idProducto) {
  let productoEncontrado = buscarProductoPorId(idProducto);

  if (productoEncontrado === null) {
    alert("No existe un producto con ese número.");
  } else {
    carrito.push(productoEncontrado);
    total = total + productoEncontrado.precio;
    alert("Producto agregado: " + productoEncontrado.nombre);
    console.log("Agregado:", productoEncontrado.nombre, "- Total: $" + total);
  }
}

function quitarUltimoProducto() {
  if (carrito.length === 0) {
    alert("El carrito está vacío.");
  } else {
    let eliminado = carrito.pop();
    total = total - eliminado.precio;
    alert("Se quitó: " + eliminado.nombre);
    console.log("Eliminado:", eliminado.nombre, "- Total: $" + total);
  }
}

function verTotalActual() {
  alert("Total actual: $" + total);
  console.log("Consulta de total actual: $" + total);
}

function mostrarResumenPedido(nombreCliente, fila, asiento) {
  let resumen =
    "Gracias " +
    nombreCliente +
    ". Fila " +
    fila +
    ", asiento " +
    asiento +
    ".\n\nProductos:\n";

  for (let i = 0; i < carrito.length; i++) {
    resumen += "- " + carrito[i].nombre + " ($" + carrito[i].precio + ")\n";
  }

  resumen += "\nTOTAL: $" + total;

  console.log("Resumen final:\n" + resumen);
  alert(resumen);
}

function iniciarSimulador() {
  let nombreCliente = prompt("Ingresá tu nombre:");
  if (!nombreCliente) nombreCliente = "Invitado";

  let filaButaca = prompt("Ingresá la fila de tu butaca:");
  if (!filaButaca) filaButaca = "Sin fila";

  let numeroButaca = prompt("Ingresá el número de tu butaca:");
  if (!numeroButaca) numeroButaca = "Sin número";

  let deseaPedir = confirm(
    "Hola " +
      nombreCliente +
      ". Estás en la fila " +
      filaButaca +
      ", asiento " +
      numeroButaca +
      ". ¿Querés hacer un pedido al candy bar?"
  );

  if (!deseaPedir) {
    alert("No se realizará ningun pedido.");
    console.log("El usuario no quiso hacer ningun pedido.");
    return;
  }

  do {
    let opcion = prompt(
      "Menú principal:\n" +
        "1 - Ver menú y agregar productos\n" +
        "2 - Ver total hasta el momento\n" +
        "3 - Finalizar pedido"
    );

    switch (opcion) {
      case "1":
        let seguirAgregando = true;

        while (seguirAgregando) {
          let eleccionProducto = prompt(
            "Menú Candy Bar:\n" +
              "1. Pochoclos chicos - $3500\n" +
              "2. Pochoclos medianos - $4200\n" +
              "3. Pochoclos grandes - $5200\n" +
              "4. Gaseosa chica - $2500\n" +
              "5. Gaseosa grande - $3200\n" +
              "6. Agua mineral - $2200\n" +
              "7. Nachos con queso - $4800\n" +
              "8. Pancho clásico - $3500\n" +
              "9. Combo pochoclos + gaseosa - $7500\n" +
              "10 - Terminar selección\n" +
              "Ingresá el número del producto:"
          );

          if (eleccionProducto === "10") {
            seguirAgregando = false;
          } else {
            agregarProductoAlCarrito(eleccionProducto);
          }
        }
        break;

      case "2":
        verTotalActual();
        break;

      case "3":
        if (carrito.length === 0) {
          alert("Carrito vacío.");
          console.log("Intento de finalizar con carrito vacío.");
        } else {
          let confirmar = confirm(
            "Tenés " +
              carrito.length +
              " producto(s) por $" +
              total +
              ". ¿Confirmar pedido?"
          );

          if (confirmar) {
            mostrarResumenPedido(nombreCliente, filaButaca, numeroButaca);
            continuar = false;
          } else {
            alert("Pedido no confirmado.");
            console.log("Pedido no confirmado por el usuario.");
          }
        }
        break;

      default:
        alert("Opción no válida.");
        console.log("Opción inválida ingresada:", opcion);
        break;
    }
  } while (continuar);
}


iniciarSimulador();
