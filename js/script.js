const telaInicial = document.getElementById("tela-inicial");
const telaHistoria = document.getElementById("tela-historia");

const botaoIniciar = document.getElementById("iniciar-jogo");

botaoIniciar.addEventListener("click", function() {

    telaInicial.style.display = "none";
    telaHistoria.style.display = "flex";

});

const botaoContinuar = document.getElementById("continuar-jogo");

botaoContinuar.addEventListener("click", function() {

    alert("Próxima etapa em desenvolvimento!");

});
