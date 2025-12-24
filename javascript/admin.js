let utilizador = JSON.parse(localStorage.getItem("utilizador"));
let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];
let finalizadas = JSON.parse(localStorage.getItem("reservasFinalizadas")) || [];

let conteudo = document.getElementById("conteudo");


// SAIR

function Sair() {
    window.location.href = "index.html";
}

// ESTATÍSTICAS

function mostrarEstatisticas() {
    conteudo.innerHTML = `
        <h2>Estatísticas do Sistema</h2>
        <div class="box">
            <p>Total de utilizadores: ${utilizador ? 1 : 0}</p>
            <p>Total de doações: ${doacoes.length}</p>
            <p>Reservas pendentes: ${pendentes.length}</p>
            <p>Reservas finalizadas: ${finalizadas.length}</p>
        </div>
    `;
}


// UTILIZADORES

function mostrarUtilizadores() {
    if (!utilizador) {
        conteudo.innerHTML = "<p>Nenhum utilizador registado.</p>";
        return;
    }

    conteudo.innerHTML = `
        <h2> Gestão de Utilizadores</h2>
        <div class="box">
            Nome: ${utilizador.nome}<br>
            Email: ${utilizador.email}<br>
            Tipo: ${utilizador.tipo}<br><br>

            <button onclick="acao()">Validar</button>
            <button onclick="acao()">Editar</button>
            <button onclick="acao()">Bloquear</button>
            <button onclick="acao()">Remover</button>
        </div>
    `;
}


// DOAÇÕES

function mostrarDoacoes() {
    if (doacoes.length === 0) {
        conteudo.innerHTML = "<p>Nenhuma doação encontrada.</p>";
        return;
    }

    let html = `<h2>Gestão de Doações</h2>`;

    doacoes.forEach((d, index) => {
        html += `
            <div class="box">
                <strong>${d.nome}</strong><br>
                Tipo: ${d.tipo}<br>
                Quantidade: ${d.quantidade}<br>
                Validade: ${d.prazo}<br>
                Estado: ${d.estado || "Disponível"}<br><br>

                <button onclick="apagarDoacao(${index})">Apagar</button>
            </div>
        `;
    });

    conteudo.innerHTML = html;
}


// RESERVAS PENDENTES

function mostrarReservasPendentes() {
    pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];

    if (pendentes.length === 0) {
        conteudo.innerHTML = "<p>Não há reservas pendentes.</p>";
        return;
    }

    let html = `<h2>Reservas Pendentes</h2>`;

    pendentes.forEach((r, index) => {
        html += `
            <div class="box">
                <strong>${r.nome}</strong><br>
                Quantidade: ${r.quantidade}<br>
                Data: ${r.data}<br>
                Estado: ${r.estado}<br><br>

                <button onclick="aprovarReserva(${index})">Aprovar</button>
                <button onclick="reprovarReserva(${index})">Reprovar</button>
            </div>
        `;
    });

    conteudo.innerHTML = html;
}


// APROVAR / REPROVAR

function aprovarReserva(index) {
    let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];
    let finalizadas = JSON.parse(localStorage.getItem("reservasFinalizadas")) || [];
    let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];

    let reserva = pendentes.splice(index, 1)[0];
    reserva.estado = "Aprovado";

    doacoes[reserva.idDoacao].estado = "Reservado";

    finalizadas.push(reserva);

    localStorage.setItem("reservasPendentes", JSON.stringify(pendentes));
    localStorage.setItem("reservasFinalizadas", JSON.stringify(finalizadas));
    localStorage.setItem("doacoes", JSON.stringify(doacoes));

    mostrarReservasPendentes();
}

function reprovarReserva(index) {
    let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];
    let finalizadas = JSON.parse(localStorage.getItem("reservasFinalizadas")) || [];

    let reserva = pendentes.splice(index, 1)[0];
    reserva.estado = "Reprovado";

    finalizadas.push(reserva);

    localStorage.setItem("reservasPendentes", JSON.stringify(pendentes));
    localStorage.setItem("reservasFinalizadas", JSON.stringify(finalizadas));

    mostrarReservasPendentes();
}


// DENÚNCIAS

function mostrarDenuncias() {
    conteudo.innerHTML = `
        <h2>Gestão de Denúncias</h2>
        <div class="box">
            <p>Nenhuma denúncia registada.</p>
        </div>
    `;
}


// OUTROS

function apagarDoacao(index) {
    if (confirm("Deseja apagar esta doação?")) {
        doacoes.splice(index, 1);
        localStorage.setItem("doacoes", JSON.stringify(doacoes));
        mostrarDoacoes();
    }
}

function acao() {
    alert("Funcionalidade prevista para a versão MERN.");
}

function mostrarReservas() {
    let pendentes = JSON.parse(localStorage.getItem("reservasPendentes")) || [];
    let finalizadas = JSON.parse(localStorage.getItem("reservasFinalizadas")) || [];

    let html = `<h2>Todas as Reservas</h2>`;

    if (pendentes.length === 0 && finalizadas.length === 0) {
        conteudo.innerHTML = "<p>Não há reservas registadas.</p>";
        return;
    }

    
    // PENDENTES

    if (pendentes.length > 0) {
        html += `<h3>Pendentes</h3>`;
        pendentes.forEach((r, index) => {
            html += `
                <div class="box">
                    <strong>${r.nome}</strong><br>
                    Quantidade: ${r.quantidade}<br>
                    Data: ${r.data}<br>
                    Estado: <strong>${r.estado}</strong><br><br>

                    <button onclick="aprovarReserva(${index})">Aprovar</button>
                    <button onclick="reprovarReserva(${index})">Reprovar</button>
                </div>
            `;
        });
    }

    
    // FINALIZADAS
   
    if (finalizadas.length > 0) {
        html += `<h3>inalizadas</h3>`;
        finalizadas.forEach(r => {
            html += `
                <div class="box">
                    <strong>${r.nome}</strong><br>
                    Quantidade: ${r.quantidade}<br>
                    Data: ${r.data}<br>
                    Estado: <strong>${r.estado}</strong>
                </div>
            `;
        });
    }

    conteudo.innerHTML = html;
}

