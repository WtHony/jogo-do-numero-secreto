let listaNumeroSortiados = [];
let numeroMaximo = 10;
let numeroSecreto = gerarNumeroSecreto();
let contTentativas = 1;

exibirMsgInicial();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR';
        utterance.rate = 1.2;
        window.speechSynthesis.speak(utterance);
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMsgInicial() {
    exibirTextoNaTela('h1', "Jogo do número secreto");
    exibirTextoNaTela('p', `Tente advinhar o número secreto entre 1 e ${numeroMaximo}!`);
}

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        let palavratentativa = contTentativas > 1 ? "tentativas" : "tentativa";
        let msgTentativas = `Você acertou o número secreto em ${contTentativas} ${palavratentativa}`;
        exibirTextoNaTela('h1', "Parabéns!");
        exibirTextoNaTela('p', msgTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute < numeroSecreto) {
            exibirTextoNaTela('p', "o némero secreto é maior");
        } else {
            exibirTextoNaTela('p', "o némero secreto é menor");
        }
        contTentativas++;
        limparCampo();
    }
}

function gerarNumeroSecreto() {
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let tamanhoLista = listaNumeroSortiados.length;

    if (tamanhoLista == numeroMaximo) {
        return listaNumeroSortiados = [];
    }
    if (listaNumeroSortiados.includes(numeroEscolhido)) {
        return gerarNumeroSecreto();
    } else {
        listaNumeroSortiados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo() {
    campo = document.querySelector('input');
    campo.value = "";
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroSecreto();
    contTentativas = 1;
    limparCampo();
    exibirMsgInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}