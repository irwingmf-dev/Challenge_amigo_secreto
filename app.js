let amigos = [];

// Adicionar um amigo à lista
function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  if (nome === "") {
    alert("Digite um nome válido!");
    return;
  }

  amigos.push(nome);
  atualizarLista();

  input.value = "";
  input.focus();
}

// Atualizar a lista de amigos na tela
function atualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  amigos.forEach((nome) => {
    const li = document.createElement("li");
    li.textContent = nome;
    lista.appendChild(li);
  });
}

// Sortear um amigo e remover da lista
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  if (amigos.length === 0) {
    resultado.innerHTML = `<li>Todos os amigos já foram sorteados! 
      <button onclick="resetarJogo()">Reiniciar</button></li>`;
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const sorteado = amigos[indice];

  amigos.splice(indice, 1);

  resultado.innerHTML = `<li>Seu amigo secreto é: <strong>${sorteado}</strong></li>`;
  atualizarLista();
}

// Resetar o jogo
function resetarJogo() {
  amigos = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("amigo").value = "";
}
//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
