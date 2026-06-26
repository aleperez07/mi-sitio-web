// Botón hero
        document.querySelector("#boton").addEventListener("click", function() {
            document.querySelector("#titulo").textContent = "¡Gracias por contactarte! Te escribo pronto.";
            document.querySelector("#boton").textContent = "Mensaje enviado ✓";
            document.querySelector("#boton").style.backgroundColor = "#2c3e50";
        });

        // Formulario de contacto
        document.querySelector("#enviar").addEventListener("click", function() {
            let nombre = document.querySelector("#nombre").value;
            let email = document.querySelector("#email").value;
            let mensaje = document.querySelector("#mensaje").value;
            let telefono = document.querySelector("#telefono").value;
            let respuesta = document.querySelector("#respuesta");

            if (nombre === "" || email === "" || mensaje === "" || telefono === "") {
                respuesta.textContent = "⚠️ Por favor completá todos los campos.";
                respuesta.style.color = "red";
            } else {
                respuesta.textContent = "✓ Mensaje enviado correctamente. ¡Gracias, " + nombre + "!";
                respuesta.style.color = "green";
                document.querySelector("#nombre").value = "";
                document.querySelector("#email").value = "";
                document.querySelector("#mensaje").value = "";
            }
        });

        // Lista de productos
        let productos = [
            { nombre: "Landing Page básica", precio: 150 },
            { nombre: "Tienda Shopify", precio: 300 },
            { nombre: "Automatización simple", precio: 100 }
        ];

        let contenedor = document.querySelector("#lista-productos");

        productos.forEach(function(producto) {
            contenedor.innerHTML += `
                <div class="tarjeta">
                    <h3>${producto.nombre}</h3>
                    <p>$${producto.precio} USD</p>
                </div>
            `;
        });// API del dólar
document.querySelector("#btn-dolar").addEventListener("click", function() {
    let resultado = document.querySelector("#resultado-dolar");
    resultado.textContent = "Cargando...";

    fetch("https://dolarapi.com/v1/dolares/blue")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            resultado.innerHTML = `
                <p>💵 Dólar Blue</p>
                <p>Compra: $${data.compra}</p>
                <p>Venta: $${data.venta}</p>
            `;
        })
        .catch(function(error) {
            resultado.textContent = "Error al obtener la cotización.";
        });
});// API del clima
document.querySelector("#btn-clima").addEventListener("click", function() {
    let ciudad = document.querySelector("#ciudad").value;
    let resultado = document.querySelector("#resultado-clima");

    if (ciudad === "") {
        resultado.textContent = "⚠️ Escribí una ciudad primero.";
        return;
    }

    resultado.textContent = "Cargando...";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=TU_API_KEY&units=metric&lang=es`)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.cod === "404") {
                resultado.textContent = "⚠️ Ciudad no encontrada. Probá con otro nombre.";
                return;
            }
            resultado.innerHTML = `
                <p>📍 ${data.name}, ${data.sys.country}</p>
                <p>🌡️ Temperatura: ${data.main.temp}°C</p>
                <p>💧 Humedad: ${data.main.humidity}%</p>
                <p>🌤️ Condición: ${data.weather[0].description}</p>
            `;
        })
        .catch(function(error) {
            resultado.textContent = "Error al obtener el clima.";
        });
});// Lista de tareas con localStorage
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function mostrarTareas() {
    let lista = document.querySelector("#lista-tareas");
    lista.innerHTML = "";

    tareas.forEach(function(tarea, index) {
        lista.innerHTML += `
            <li class="${tarea.completada ? 'completada' : ''}">
                <span onclick="toggleTarea(${index})" style="cursor:pointer">${tarea.texto}</span>
                <button onclick="eliminarTarea(${index})">Eliminar</button>
            </li>
        `;
    });
}

function toggleTarea(index) {
    tareas[index].completada = !tareas[index].completada;
    guardarTareas();
    mostrarTareas();
}

function eliminarTarea(index) {
    tareas.splice(index, 1);
    guardarTareas();
    mostrarTareas();
}

document.querySelector("#btn-agregar").addEventListener("click", function() {
    let input = document.querySelector("#nueva-tarea");
    let texto = input.value;

    if (texto === "") return;

    tareas.push({ texto: texto, completada: false });
    guardarTareas();
    mostrarTareas();
    input.value = "";
});

mostrarTareas();