let numeroSecreto = Math.floor(Math.random() * 11); // número secreto inicial
let tentativas = 0; // contador de tentativas

function verificar() {
  const palpite = document.getElementById("palpite").value;
  const resultado = document.getElementById("resultado");

  if (palpite === "") {
    resultado.textContent = "Digite um número!";
    resultado.style.color = "red";
    return;
  }

  tentativas++;

  if (parseInt(palpite) === numeroSecreto) {
    resultado.textContent = "🎉 Parabéns! Você acertou!";
    resultado.style.color = "green";
    reiniciarJogo();
  } else {
    if (tentativas >= 4) {
      resultado.textContent = "❌ Errou 4 vezes! O número era " + numeroSecreto + ". Novo número sorteado.";
      resultado.style.color = "blue";
      reiniciarJogo();
    } else {
      resultado.textContent = "❌ Errou! Tente novamente! (" + tentativas + "/4 tentativas)";
      resultado.style.color = "orange";
    }
  }

  document.getElementById("palpite").value = ""; // limpa o campo
}

function reiniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 11); // novo número secreto
  tentativas = 0; // reseta tentativas
}