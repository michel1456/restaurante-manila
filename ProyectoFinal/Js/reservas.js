function guardarReserva() {
    const nombres = document.getElementById("nombres").value;
    const cedula = document.getElementById("cedula").value;
    const numero = document.getElementById("numero").value;
    const numerop = document.getElementById("numerop").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    if (nombres === "" || cedula === "" || numero === "" || numerop === "" || fecha === "" || hora === "") {
        alert("Por favor, complete todos los campos.");
        return;
    }

    const reservaRow = document.createElement("tr");
    reservaRow.innerHTML = 
    `<td>${nombres}</td>
    <td>${cedula}</td>
    <td>${numero}</td>
    <td>${numerop}</td>
    <td>${fecha}</td>
    <td>${hora}</td>`;  

    const reservaTableBody = document.querySelector("#reservaTable tbody");
    reservaTableBody.appendChild(reservaRow);

    document.getElementById("nombres").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("numerop").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("hora").value = "";

    alert("Tu reserva se guardó exitosamente");
}

function mostrarReservas() {
    const fechaFiltro = document.getElementById("fechaFiltro").value;
    const reservaRows = document.querySelectorAll("#reservaTable tbody tr");
    const tablaReservas = document.getElementById("reservaTable");

    if (tablaReservas.style.display === "none" || tablaReservas.style.display === "") {
        tablaReservas.style.display = "table";
    } else {
        tablaReservas.style.display = "none";
    }

   
    reservaRows.forEach((row) => {
        const fechaReserva = row.querySelector("td:nth-child(5)").textContent;
        if (fechaFiltro === "" || fechaReserva === fechaFiltro) {
            row.style.display = "table-row";
        } else {
            row.style.display = "none";
        }
    });    
}
function IniciarSesion() {
    const username = prompt("Ingrese su nombre de usuario:");
    const password = prompt("Ingrese su contraseña:");
    if (username === "mena" && password === "12345") {
        mostrarReservas();
        document.getElementById("fechaFiltro").style.display = "block";
        document.getElementById("filtrar").style.display = "block";
    } else {
        alert("Los datos son incorrectos, intente de nuevo");
    }
}