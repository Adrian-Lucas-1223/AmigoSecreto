//Versão pessoal. Obs: Aguns trechos podem ter sidos copiados da versão do curso.

let listaAmigos = document.getElementById("lista-amigos");
let mostrarSorteio = document.getElementById("lista-sorteio");
let listaSorteio = []

function adicionar() {
    let nomeAmigo = document.getElementById("nome-amigo").value;
    
    if (! isNaN(nomeAmigo)) {
        alert("Insira um nome.");
        return;
    }
    
    if (listaSorteio.includes(nomeAmigo)) {
        alert("Nome repetido, adicione outro.");
        return;
    }

    if (listaAmigos.textContent == "") {
        listaAmigos.textContent = nomeAmigo;
    } else {
        listaAmigos.textContent = listaAmigos.textContent + ", " + nomeAmigo;
    }
    
    listaSorteio.push(nomeAmigo);
    console.log(listaSorteio);
    
    document.getElementById("nome-amigo").value = "";
}

function sortear() {
    document.getElementById("lista-sorteio").textContent = ""

    if (listaSorteio.length < 4) {
        alert("Adicione pelo menos quatro amigos para o sorteio.");
        return;
    }

    let listaEmbaralhada = embaralhar(listaSorteio);

    for (let i = 0; i < listaSorteio.length; i++) {
        if (i == listaSorteio.length - 1){
            mostrarSorteio.innerHTML = mostrarSorteio.innerHTML + listaEmbaralhada[i] + " --> " + listaEmbaralhada[0] + '<br>';    
        } else {
            mostrarSorteio.innerHTML = mostrarSorteio.innerHTML + listaEmbaralhada[i] + " --> " + listaEmbaralhada[i + 1] + '<br>';
        }
    }

}

function embaralhar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    // Gera um índice aleatório entre 0 e i
    const j = Math.floor(Math.random() * (i + 1));
    
    // Troca elementos (destructuring assignment)
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function reiniciar() {
    listaAmigos.textContent = "";
    mostrarSorteio.textContent = "";
    listaSorteio = [];
}

