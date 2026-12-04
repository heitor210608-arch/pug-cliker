let petiscos = 0;
let petiscosPorClique = 1;
let petiscosPorSegundo = 0;

let qtdRacao = 0;
let custoRacao = 15;

let qtdBolinha = 0;
let custoBolinha = 50;

let qtdCaminha = 0;
let custoCaminha = 200;

const textoPetiscos = document.getElementById("qtd-petiscos");
const textoPorClique = document.getElementById("por-clique");
const textoPorSegundo = document.getElementById("por-segundo");

const btnPug = document.getElementById("btn-pug");
const btnRacao = document.getElementById("btn-racao");
const btnBolinha = document.getElementById("btn-bolinha");
const btnCaminha = document.getElementById("btn-caminha");

const formPug = document.getElementById("form-pug");
const inputNome = document.getElementById("input-nome");
const nomePug = document.getElementById("nome-pug");
const mensagemErro = document.getElementById("mensagem-erro");

function atualizarTela() {
    textoPetiscos.textContent = petiscos;
    textoPorClique.textContent = petiscosPorClique;
    textoPorSegundo.textContent = petiscosPorSegundo;

    document.getElementById("qtd-racao").textContent = qtdRacao;
    document.getElementById("custo-racao").textContent = custoRacao;

    document.getElementById("qtd-bolinha").textContent = qtdBolinha;
    document.getElementById("custo-bolinha").textContent = custoBolinha;

    document.getElementById("qtd-caminha").textContent = qtdCaminha;
    document.getElementById("custo-caminha").textContent = custoCaminha;

    if (petiscos < custoRacao) {
        btnRacao.disabled = true;
    } else {
        btnRacao.disabled = false;
    }

    if (petiscos < custoBolinha) {
        btnBolinha.disabled = true;
    } else {
        btnBolinha.disabled = false;
    }

    if (petiscos < custoCaminha) {
        btnCaminha.disabled = true;
    } else {
        btnCaminha.disabled = false;
    }
}

btnPug.addEventListener("click", function () {
    petiscos = petiscos + petiscosPorClique;
    atualizarTela();
});

btnRacao.addEventListener("click", function () {
    if (petiscos >= custoRacao) {
        petiscos = petiscos - custoRacao;
        qtdRacao = qtdRacao + 1;
        petiscosPorClique = petiscosPorClique + 1;
        custoRacao = Math.floor(custoRacao * 1.5);
        atualizarTela();
    }
});

btnBolinha.addEventListener("click", function () {
    if (petiscos >= custoBolinha) {
        petiscos = petiscos - custoBolinha;
        qtdBolinha = qtdBolinha + 1;
        petiscosPorSegundo = petiscosPorSegundo + 2;
        custoBolinha = Math.floor(custoBolinha * 1.5);
        atualizarTela();
    }
});

btnCaminha.addEventListener("click", function () {
    if (petiscos >= custoCaminha) {
        petiscos = petiscos - custoCaminha;
        qtdCaminha = qtdCaminha + 1;
        petiscosPorSegundo = petiscosPorSegundo + 8;
        custoCaminha = Math.floor(custoCaminha * 1.5);
        atualizarTela();
    }
});

formPug.addEventListener("submit", function (event) {
    event.preventDefault();
    let novoNome = inputNome.value.trim();

    if (novoNome === "") {
        mensagemErro.textContent = "Digite um nome antes de salvar.";
    } else if (novoNome.length < 2) {
        mensagemErro.textContent = "O nome deve ter pelo menos 2 letras.";
    } else {
        mensagemErro.textContent = "";
        nomePug.textContent = novoNome;
        inputNome.value = "";
    }
});

setInterval(function () {
    if (petiscosPorSegundo > 0) {
        petiscos = petiscos + petiscosPorSegundo;
        atualizarTela();
    }
}, 1000);

atualizarTela();