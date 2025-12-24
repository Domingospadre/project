

// ELEMENTOS
let lista = document.getElementById("lista-alimentos");
let historico = document.getElementById("historico");

// DADOS
let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];
let finalizadas = JSON.parse(localStorage.getItem("reservasFinalizadas")) || [];


// MOSTRAR ALIMENTOS DISPONÍVEIS
function mostrarAlimentos(listaFiltrada) {
    lista.innerHTML = "";

    if (listaFiltrada.length === 0) {
        lista.innerHTML = "<p>Não há alimentos disponíveis.</p>";
        return;
    }

    listaFiltrada.forEach((a, index) => {

        let estado = a.estado || "Disponível";

        let botao = estado === "Disponível"
            ? `<button onclick="reservar(${index})">Reservar</button>`
            : `<button disabled>${estado}</button>`;

        lista.innerHTML += `
            <div class="doacao">
                <strong>${a.nome}</strong><br>
                Tipo: ${a.tipo}<br>
                Quantidade: ${a.quantidade}<br>
                Validade: ${a.prazo}<br>
                Estado: <strong>${estado}</strong><br><br>
                ${botao}
            </div>
        `;
    });
}


// FILTRO

function filtrar() {
    let tipo = document.getElementById("filtro").value;

    let resultado = tipo === "todos"
        ? doacoes
        : doacoes.filter(a => a.tipo === tipo);

    mostrarAlimentos(resultado);
}


// RESERVAR ALIMENTO (PENDENTE)

function reservar(index) {
    let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
    let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];

    let alimento = doacoes[index];

    let reserva = {
        id: Date.now(),
        idDoacao: index,
        nome: alimento.nome,
        quantidade: alimento.quantidade,
        estado: "Pendente",
        data: new Date().toLocaleDateString()
    };

    pendentes.push(reserva);

    // Atualiza estado do alimento
    doacoes[index].estado = "Aguardando Aprovação";

    localStorage.setItem("reservasPendentes", JSON.stringify(pendentes));
    localStorage.setItem("doacoes", JSON.stringify(doacoes));

    alert("Reserva enviada para aprovação do administrador.");

    mostrarAlimentos(doacoes);
}


// MINHAS RESERVAS (APROVADAS / REPROVADAS)

function mostrarHistorico() {
    historico.innerHTML = "";

    if (finalizadas.length === 0) {
        historico.innerHTML = "<p>Ainda não tem reservas finalizadas.</p>";
        return;
    }

    finalizadas.forEach(r => {
        historico.innerHTML += `
            <div class="doacao">
                <strong>${r.nome}</strong><br>
                Quantidade: ${r.quantidade}<br>
                Data: ${r.data}<br>
                Estado: <strong>${r.estado}</strong>
            </div>
        `;
    });
}


// SAIR

function Sair() {
    window.location.href = "index.html";
}


// INICIALIZAÇÃO

mostrarAlimentos(doacoes);
mostrarHistorico();
