// Variáveis jogadores
let jogadores = ["Lolzin Comédia", "Kratos Cansadão", "Lalfaye Rancorosa", "Ellie e Dina", "Aloy e Seika"];
let vitorias = [
  ["Lolzin Comédia", 8],
  ["Kratos Cansadão", 53],
  ["Lalfaye Rancorosa", 78],
  ["Ellie e Dina", 96],
  ["Aloy e Seika", 111]
];

let derrotas = [
  ["Lolzin Comédia", 2],
  ["Kratos Cansadão", 1],
  ["Lalfaye Rancorosa", 3],
  ["Ellie e Dina", 3],
  ["Aloy e Seika", 0]
];

// Função para calcular o nível de acordo com saldo
function calcularRankeadas(vitorias, derrotas) {
  let saldoVitorias = vitorias - derrotas;

  if (saldoVitorias <= 10) return { saldoVitorias, nivel: "Ferro" };
  else if (saldoVitorias <= 20) return { saldoVitorias, nivel: "Bronze" };
  else if (saldoVitorias <= 50) return { saldoVitorias, nivel: "Prata" };
  else if (saldoVitorias <= 80) return { saldoVitorias, nivel: "Ouro" };
  else if (saldoVitorias <= 90) return { saldoVitorias, nivel: "Diamante" };
  else if (saldoVitorias <= 100) return { saldoVitorias, nivel: "Lendário" };
  else return { saldoVitorias, nivel: "Imortal" };
}

// Loop para calcular e exibir o rank de todos os jogadores
for (let i = 0; i < jogadores.length; i++) {
  let nome = jogadores[i];
  let vits = vitorias[i][1];
  let ders = derrotas[i][1];

  let resultado = calcularRankeadas(vits, ders);

  console.log(`O Herói ${nome} tem saldo de ${resultado.saldoVitorias} e está no nível de ${resultado.nivel}`);
}
