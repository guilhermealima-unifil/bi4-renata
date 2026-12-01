// let nome = prompt("Digite seu nome:");
// let idade = prompt("Digite sua idade:");

// console.log("Nome: " + nome);
// console.log("Idade: " + idade);

// let n1 = prompt("Digite o primeiro número: ");
// let n2 = prompt("Digite o segundo número: ");

// let soma = parseInt(n1) + parseInt(n2);

// console.log("O resultado é: " + soma);

// let produto = prompt("Digite o nome do produto: ");
// let preco = Number(prompt("Digite o preço do produto: "));
// let estoque = Number(prompt("Digite a quantidade do produto em estoque: "));

// function mostrarDados(produto, preco, estoque) {
//   return (
//     "Produto: " + produto + "\nPreço: " + preco + "\nQuantidade: " + estoque
//   );
// }

// console.log(produto, preco, estoque);

// let pessoa = {
//   nome: "Ana",
//   idade: 18,
//   falar: function () {
//     return "Olá";
//   },
// };

// let frutas = ["maçã", "banana", "uva"];

// console.log(pessoa.nome);
// pessoa.idade = 26;
// console.log(pessoa.idade);
// console.log(pessoa.falar());

// console.log(frutas);
// frutas.push("laranja");
// console.log(frutas);
// frutas.unshift("abacaxi");
// console.log(frutas);
// frutas.shift();
// frutas.pop();
// console.log(frutas);

// console.log(frutas.indexOf("uva"));
// console.log(frutas.filter((item) => item === "uva"));

// frutas.splice(1, 2);
// console.log(frutas);

// let livro = {
//   titulo: "Unifil",
//   autor: "Pedro Ruffo",
//   publicacao: 2026,
//   mostrarInformacoes: function () {
//     return (
//       "Livro: " +
//       this.titulo +
//       "\nAutor: " +
//       this.autor +
//       "\nAno de publicação: " +
//       this.publicacao
//     );
//   },
// };

// console.log(livro.mostrarInformacoes());

// let numeros = [10, 20, 30, 42, 57];

// function somarPontas(numeros) {
//   return numeros[0] + numeros[numeros.length - 1];
// }

// console.log(somarPontas(numeros));

let aluno = {
  nome: "Sim",
  idade: 10,
  notas: [7, 8, 9],
  situacao: function () {
    return verificarAprovacao(this.notas);
  },
  mostrarInformacoes: function () {
    return (
      "Aluno: " +
      this.nome +
      "\nIdade: " +
      this.idade +
      "\nSituação: " +
      this.situacao()
    );
  },
};

function calcularMedia(numeros) {
  let media = 0;

  for (let i = 0; i < numeros.length; i++) {
    media += numeros[i];
  }

  return media;
}

function verificarAprovacao(notas) {
  let media = calcularMedia(notas);

  if (media >= 7) {
    return "Aprovado";
  } else {
    return "Reprovado";
  }
}

console.log(aluno.mostrarInformacoes());
