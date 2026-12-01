let botaoTema = document.getElementById("botao-tema");

// Tema claro / escuro
function atualizarTextoBotao() {
  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "☀ ";
  } else {
    botaoTema.textContent = "☾ ";
  }
}

function alternarTema() {
  document.body.classList.toggle("escuro");
  localStorage.setItem("tema", document.body.classList.contains("escuro"));
  atualizarTextoBotao();
}

if (localStorage.getItem("tema") === "true") {
  document.body.classList.add("escuro");
}

atualizarTextoBotao();
botaoTema.addEventListener("click", alternarTema);

// Aparecer ao rolar a página
function revelarAoRolar() {
  let elementos = document.querySelectorAll(".revelar");

  for (let i = 0; i < elementos.length; i++) {
    let posicao = elementos[i].getBoundingClientRect().top;

    if (posicao < window.innerHeight - 50) {
      elementos[i].classList.add("visivel");
    }
  }
}

window.addEventListener("scroll", revelarAoRolar);
revelarAoRolar();

// Formulário (só na página inicial)
let formulario = document.getElementById("formulario");

function enviarFormulario(evento) {
  evento.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let proposta = document.getElementById("proposta").value;
  let mensagem = document.getElementById("mensagem-form");

  if (nome === "" || email === "" || proposta === "") {
    mensagem.textContent = "Preencha todos os campos antes de enviar.";
    mensagem.className = "erro";
  } else {
    mensagem.textContent = "Obrigado, " + nome + "! Sua proposta foi enviada.";
    mensagem.className = "sucesso";
    formulario.reset();
  }
}

if (formulario) {
  formulario.addEventListener("submit", enviarFormulario);
}
