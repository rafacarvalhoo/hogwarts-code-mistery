const telaInicial = document.getElementById("tela-inicial");
const telaHistoria = document.getElementById("tela-historia");

const botaoIniciar = document.getElementById("iniciar-jogo");

botaoIniciar.addEventListener("click", function() {

    telaInicial.style.display = "none";
    telaHistoria.style.display = "flex";

});

const botaoContinuar = document.getElementById("continuar-jogo");
const telaPersonagem = document.getElementById("tela-personagem");

botaoContinuar.addEventListener("click", function() {
    telaHistoria.style.display = "none";
    telaPersonagem.style.display = "flex";
});

// SELEÇÃO DA CASA

let casaSelecionada = "";

const opcoesCasa = document.querySelectorAll(".casa-opcao");

opcoesCasa.forEach(function(botao) {

    botao.addEventListener("click", function() {

        opcoesCasa.forEach(function(casa) {
            casa.classList.remove("selecionada");
        });

        botao.classList.add("selecionada");

        casaSelecionada = botao.dataset.casa;

        console.log("Casa escolhida:", casaSelecionada);

    });

});

// CONFIRMAR PERSONAGEM

const botaoConfirmar = document.getElementById("confirmar-personagem");

const nomePersonagem = document.getElementById("nome-personagem");
const estiloUniforme = document.getElementById("aparencia-personagem");

const telaBoasVindas = document.getElementById("tela-boas-vindas");
const mensagemJogador = document.getElementById("mensagem-jogador");

botaoConfirmar.addEventListener("click", function() {

    const nome = nomePersonagem.value.trim();
    const uniforme = estiloUniforme.value;

    if (nome === "") {
        alert("Digite o nome do seu personagem!");
        return;
    }

    if (casaSelecionada === "") {
        alert("Escolha uma casa de Hogwarts!");
        return;
    }

    const personagem = {
        nome: nome,
        casa: casaSelecionada,
        uniforme: uniforme
    };

    localStorage.setItem("personagem", JSON.stringify(personagem));

    mensagemJogador.textContent = "Bem-vindo(a) a Hogwarts, " + nome + "!";

    telaPersonagem.style.display = "none";
    telaBoasVindas.style.display = "flex";

});

// ENTRAR NO SALÃO PRINCIPAL

const botaoIniciarMissao = document.getElementById("iniciar-missao");
const telaSalao = document.getElementById("tela-salao");

botaoIniciarMissao.addEventListener("click", function() {

    telaBoasVindas.style.display = "none";
    telaSalao.style.display = "flex";

});