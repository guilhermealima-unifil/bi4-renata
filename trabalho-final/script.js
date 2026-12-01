// Aluno: Guilherme Murakami Alima
// Trabalho final - Portfólio (JavaScript usado nas 3 páginas)

// Botão que troca o tema (existe em todas as páginas)
let botaoTema = document.getElementById("botao-tema");

// Tema claro / escuro

// Troca o ícone do botão: sol no tema escuro e lua no tema claro
function atualizarTextoBotao() {
  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "☀ ";
  } else {
    botaoTema.textContent = "☾ ";
  }
}

// Liga/desliga a classe "escuro" no body e guarda a escolha no navegador
function alternarTema() {
  document.body.classList.toggle("escuro");
  localStorage.setItem("tema", document.body.classList.contains("escuro"));
  atualizarTextoBotao();
}

// Ao abrir a página, aplica o tema que foi guardado da última vez
if (localStorage.getItem("tema") === "true") {
  document.body.classList.add("escuro");
}

atualizarTextoBotao();
botaoTema.addEventListener("click", alternarTema);

// Aparecer ao rolar a página

// Percorre os elementos com a classe "revelar" e mostra os que já entraram na tela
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

// Formulário (só existe na página inicial)
// O formulário NÃO funciona de verdade: nada é enviado para nenhum servidor.
// Aqui só validamos os campos e mostramos uma mensagem na tela.
let formulario = document.getElementById("formulario");

// Impede o envio normal, confere os campos e mostra a mensagem de erro ou sucesso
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

// Só liga o evento se o formulário existir (nas outras páginas ele não existe)
if (formulario) {
  formulario.addEventListener("submit", enviarFormulario);
}
