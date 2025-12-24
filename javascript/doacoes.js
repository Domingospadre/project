let form = document.getElementById("formAlimento");
let lista = document.getElementById("lista-doacoes");
let contador = document.getElementById("contador");

// Buscar doações guardadas
let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [];
let indexEdicao = null;

// Definir data mínima (hoje)
let campoData = document.getElementById("prazo");
let hojeISO = new Date().toISOString().split("T")[0];
campoData.min = hojeISO;

// Mostrar doações
function mostrarDoacoes() {
    lista.innerHTML = "";
    contador.innerHTML = `Total de doações: <strong>${doacoes.length}</strong>`;

    if (doacoes.length === 0) {
        lista.innerHTML = "<p>Nenhuma doação publicada.</p>";
        return;
    }

    doacoes.forEach((d, index) => {
        lista.innerHTML += `
            <div class="doacao">
                <strong>${d.nome}</strong><br>
                Tipo: ${d.tipo}<br>
                Quantidade: ${d.quantidade} ${d.unidade}<br>
                Validade: ${d.prazo}<br>
                Publicado em: ${d.dataPublicacao}<br>
                Status: <strong>${d.status}</strong><br><br>

                <button onclick="editarDoacao(${index})">Editar</button>
                <button onclick="apagarDoacao(${index})">Apagar</button>
            </div>
        `;
    });
}

// Publicar / Atualizar
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let tipo = document.getElementById("tipo").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let unidade = document.getElementById("unidade").value;
    let prazoValor = document.getElementById("prazo").value;

    if (!nome || !tipo || quantidade <= 0 || !unidade || !prazoValor) {
        alert("Preencha todos os campos corretamente.");
        return;
    }

    let hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    let prazo = new Date(prazoValor);
    prazo.setHours(0, 0, 0, 0);

    if (prazo < hoje) {
        alert("O prazo de validade não pode ser anterior à data atual.");
        return;
    }

    if (indexEdicao === null) {
        // Nova doação
        let novaDoacao = {
            nome,
            tipo,
            quantidade,
            unidade,
            prazo: prazoValor,
            status: "Disponível",
            dataPublicacao: hoje.toLocaleDateString()
        };

        doacoes.push(novaDoacao);
        alert("Doação publicada com sucesso!");
    } else {
        // Atualizar doação
        doacoes[indexEdicao].nome = nome;
        doacoes[indexEdicao].tipo = tipo;
        doacoes[indexEdicao].quantidade = quantidade;
        doacoes[indexEdicao].unidade = unidade;
        doacoes[indexEdicao].prazo = prazoValor;

        alert("Doação atualizada com sucesso!");
        indexEdicao = null;
    }

    localStorage.setItem("doacoes", JSON.stringify(doacoes));
    form.reset();
    mostrarDoacoes();
});

// Editar
function editarDoacao(index) {
    let d = doacoes[index];

    document.getElementById("nome").value = d.nome;
    document.getElementById("tipo").value = d.tipo;
    document.getElementById("quantidade").value = d.quantidade;
    document.getElementById("unidade").value = d.unidade;
    document.getElementById("prazo").value = d.prazo;

    indexEdicao = index;
}

// Apagar
function apagarDoacao(index) {
    if (confirm("Tem certeza que deseja apagar esta doação?")) {
        doacoes.splice(index, 1);
        localStorage.setItem("doacoes", JSON.stringify(doacoes));
        mostrarDoacoes();
    }
}

// Mostrar ao carregar
mostrarDoacoes();

function Sair() {
    window.location.href = "index.html";
}
