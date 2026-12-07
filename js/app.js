const formSigno = document.getElementById("formSigno");

if (formSigno) {
    formSigno.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const selectSigno = document.getElementById("opcaoSigno");
        const notaInput = document.getElementById("notaSigno");
        const radioMarcado = document.querySelector('input[name="identificou"]:checked');

        const erroSigno = document.getElementById("erroSigno");
        const erroNota = document.getElementById("erroNota");
        const erroFeedback = document.getElementById("erroFeedback");
        const mensagemSucesso = document.getElementById("mensagemSucesso");

        // trim() remove espaços extras antes e depois do texto
        const signo = selectSigno.value.trim();
        const nota = notaInput.value.trim();

        // Limpa mensagens antigas antes de conferir de novo
        erroSigno.textContent = "";
        erroNota.textContent = "";
        erroFeedback.textContent = "";
        mensagemSucesso.textContent = "";

        let tudoCerto = true;

        if (signo === "") {
            erroSigno.textContent = "Escolha um Signo de Auréola.";
            tudoCerto = false;
        }

        if (nota.length < 5) {
            erroNota.textContent = "Escreva um comentário com pelo menos 5 caracteres.";
            tudoCerto = false;
        }

        if (!radioMarcado) {
            erroFeedback.textContent = "Marque Sim ou Não.";
            tudoCerto = false;
        }

        if (tudoCerto) {
            mensagemSucesso.textContent =
                "Obrigado por usar nosso serviço. A magia vem de dentro. Também ajuda ter uma varinha!";
        }
    });

    formSigno.addEventListener("reset", function (evento) {
        const querLimpar = confirm("Deseja limpar o formulário?");
        if (!querLimpar) {
            evento.preventDefault();
        }
    });
}

// Abre/fecha por classe e fecha ao clicar fora
const btnMenu = document.getElementById("btn_menu");
const menuOpcoes = document.getElementById("menu_opcoes");

if (btnMenu && menuOpcoes) {
    btnMenu.addEventListener("click", function (evento) {
        evento.stopPropagation();
        menuOpcoes.classList.toggle("menu_aberto");
    });

    document.addEventListener("click", function (evento) {
        if (!menuOpcoes.contains(evento.target) && evento.target !== btnMenu) {
            menuOpcoes.classList.remove("menu_aberto");
        }
    });
}

// Botão de destacar seção nas páginas de rainha
const btnAnimar = document.getElementById("btn-animar");

if (btnAnimar) {
    btnAnimar.addEventListener("click", function () {
        const secaoDetalhes = document.querySelector(".area_rainha_detalhes");
        if (secaoDetalhes) {
            secaoDetalhes.classList.toggle("secao_destacada");
        }
    });
}