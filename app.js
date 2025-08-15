let arrayNomesAmigos = [];

function adicionarNomeAoArray(nome) {
    arrayNomesAmigos.push(nome);
    console.log(arrayNomesAmigos);
}

function adicionarNomeNaLista(nome) {
    const lista = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nome;
    lista.appendChild(li);
}

function limparInput() {
    document.getElementById('amigo').value = "";
}

function adicionarAmigo() { //funcionando corretamente
    let valorNomes = document.getElementById('amigo');

    if (valorNomes.value.trim() === "") {
        alert("Alerta!!! Digite o nome de um amigo para poder adiciona-lo a lista");
        return;
    }

    adicionarNomeAoArray(valorNomes.value);
    adicionarNomeNaLista(valorNomes.value);
    limparInput();
}

function sortearAmigo() { //funcionando corretamente
    if (arrayNomesAmigos.length === 0) {
        alert("Adicione nomes para sortear");
        return;
    }

    let limparLi = document.querySelectorAll('li');
    for (let i = 0; i < limparLi.length; i++) {
        limparLi[i].innerHTML = "";
    }

    let indiceAleatorio = Math.floor(Math.random() * arrayNomesAmigos.length);
    let nomeSorteado = arrayNomesAmigos[indiceAleatorio];

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `o nome sorteado foi: ${nomeSorteado}`;
}


