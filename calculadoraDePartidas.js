// Calculadora de partidas Rankeadas

// Função para calcular o saldo das partidas
function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

// Função para classificar o nível
function classificarNivel(vitorias) {
    if (vitorias < 10) {
        return "Ferro";
    } else if (vitorias <= 20) {
        return "Bronze";
    } else if (vitorias <= 50) {
        return "Prata";
    } else if (vitorias <= 80) {
        return "Ouro";
    } else if (vitorias <= 90) {
        return "Diamante";
    } else if (vitorias <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}

// Função para exibir a mensagem final
function exibirMensagem(saldo, nivel, jogador) {
    console.log(`O Herói tem de saldo de ${saldo} está no nível de ${nivel}`);
}

// Lista de jogadores com vitórias e derrotas
let jogadores = [
    { nome: "Herói1", vitorias: 105, derrotas: 35 },
    { nome: "Herói2", vitorias: 45, derrotas: 20 },
    { nome: "Herói3", vitorias: 15, derrotas: 5 },
    { nome: "Herói4", vitorias: 8, derrotas: 3 }
];

// Loop para processar todos os jogadores
for (let jogador of jogadores) {
    let saldo = calcularSaldo(jogador.vitorias, jogador.derrotas);
    let nivel = classificarNivel(jogador.vitorias);
    exibirMensagem(saldo, nivel);
}