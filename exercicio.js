//atividade1
function aparecer(){
    document.getElementById('text').style.display = 'block'
    alert('apareceu');
}

function desaparecer(){
    document.getElementById('text').style.display = 'none'
    alert('desapareceu');
}

//atividade2
function mudar(){
    const valor = document.getElementById('nome2').value;
    const container2 = document.getElementById('text2');
    container2.innerText = valor;
}

//atividade3
const quiz = {
    pergunta: 'Qual é a linguagem de programação que estamos usando?',
    opcoes: ['A) PHP', 'B) Python', 'C) Java', 'D) JavaScript'],
    respostaCorreta: 'D) JavaScript'
};

function carregarQuiz() {
    const elementoPergunta = document.getElementById('pergunta');
    const containerOpcoes = document.getElementById('opcoes-container');

    elementoPergunta.innerText = quiz.pergunta;
    containerOpcoes.innerHTML = '';

    quiz.opcoes.forEach(opcao => {
        const botao = document.createElement('button');
        botao.innerText = opcao;
        botao.style.margin = "5px";
        
        botao.onclick = function() {
            verificarResposta(opcao);
        };

        containerOpcoes.appendChild(botao);
    });
}

function verificarResposta(opcaoSelecionada) {
    const elementoResultado = document.getElementById('resultado');

    if (opcaoSelecionada === quiz.respostaCorreta) {
        elementoResultado.innerText = "Parabéns, Você acertou.";
        elementoResultado.style.color = "green";
    } else {
        elementoResultado.innerText = "Resposta errada! Tente novamente.";
        elementoResultado.style.color = "red";
    }
}
carregarQuiz();


//atividade 4
function adicionarTarefa() {
    const input = document.getElementById('nova-tarefa');
    const lista = document.getElementById('lista-tarefas');
    const textoTarefa = input.value.trim();

    if (textoTarefa !== '') {
        const novoItem = document.createElement('li');
        novoItem.innerText = textoTarefa;
        lista.appendChild(novoItem);
        input.value = '';
    } else {
        alert('Por favor, digite uma tarefa');
    }
}

// Atividade 5 
function converterTemperatura() {
    const celsius = parseFloat(document.getElementById('celsius').value);
    const resultado = document.getElementById('resultado-temp');
    const fahrenheit = (celsius * 9 / 5) + 32;
    resultado.innerText = `${celsius}°C é igual a ${fahrenheit}°F`;
}


// Atividade 6 
function mudarSemaforo(cor) { 
    const vermelho = document.getElementById('luz-vermelha');
    const amarelo = document.getElementById('luz-amarela');
    const verde = document.getElementById('luz-verde');

    vermelho.style.backgroundColor = 'gray';
    amarelo.style.backgroundColor = 'gray';
    verde.style.backgroundColor = 'gray';

    if (cor === 'vermelho') {
        vermelho.style.backgroundColor = 'red';
    } else if (cor === 'amarelo') {
        amarelo.style.backgroundColor = 'yellow';
    } else if (cor === 'verde') {
        verde.style.backgroundColor = 'green';
    }
}


// Atividade 7 
function gerarTabuada() {
    const numero = parseInt(document.getElementById('numero-tabuada').value);
    const containerTabuada = document.getElementById('resultado-tabuada');
    
    containerTabuada.innerHTML = '';
  
    for (let i = 1; i <= 10; i++) {
        const linha = document.createElement('p');
        linha.innerText = `${numero} x ${i} = ${numero * i}`;
        containerTabuada.appendChild(linha);
    }
} 