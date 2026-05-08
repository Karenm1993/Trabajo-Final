// LOGIN
function login() {
    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (correo === "" || password === "") {
        error.textContent = "Campos obligatorios";
        return;
    }

    if (!correo.includes("@")) {
        error.textContent = "Correo inválido";
        return;
    }

    // Simulación login correcto
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

// NAVEGACIÓN
function mostrarProductos() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("productos").style.display = "block";
}

function volverDashboard() {
    document.getElementById("productos").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
}

function cerrarSesion() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("login").style.display = "block";
}

// PRODUCTOS
let productos = [];

function agregarProducto() {
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;

    if (nombre === "" || precio === "") {
        alert("Completa los campos");
        return;
    }

    productos.push({ nombre, precio });

    mostrarLista();
}

function mostrarLista() {
    const lista = document.getElementById("listaProductos");
    lista.innerHTML = "";

    productos.forEach((p, index) => {
        lista.innerHTML += `
            <li>
                ${p.nombre} - $${p.precio}
                <button onclick="eliminar(${index})">Eliminar</button>
            </li>
        `;
    });
}

function eliminar(index) {
    productos.splice(index, 1);
    mostrarLista();
}