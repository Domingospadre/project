// REGISTO
let formRegisto = document.getElementById("formRegisto");

if (formRegisto) {
    formRegisto.addEventListener("submit", function (event) {
        event.preventDefault();

        let nome = document.getElementById("nome").value;
        let email = document.getElementById("email").value;
        let tipo = document.getElementById("tipo").value;

        let utilizador = {
            nome: nome,
            email: email,
            tipo: tipo
        };

        localStorage.setItem("utilizador", JSON.stringify(utilizador));

        document.getElementById("mensagem").innerText =
            "Registo realizado com sucesso!";
    });
}

// LOGIN
let formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function (event) {
        event.preventDefault();

        let emailDigitado = document.getElementById("email").value;
        let utilizador = JSON.parse(localStorage.getItem("utilizador"));

        if (!utilizador) {
            document.getElementById("mensagem").innerText =
                "Nenhum utilizador registado.";
            return;
        }

        if (emailDigitado === utilizador.email) {
            document.getElementById("mensagem").innerText =
                "Login realizado com sucesso!";

            // Redirecionamento simples
            if (utilizador.tipo === "doador") {
                window.location.href = "painel_doador.html";
            } else if(utilizador.tipo === "admin") {
                window.location.href = "painel_admin.html";
            }else{
                window.location.href = "painel_beneficiario.html";
            }

        } else {
            document.getElementById("mensagem").innerText =
                "Email incorreto.";
        }
    });
}
function Sair() {
            window.location.href = "index.html";   
        }



