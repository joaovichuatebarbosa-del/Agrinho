// Variáveis de estado do jogo
let moedas = 100;
let alimentos = 0;
let floresta = 50; // começa com 50% de mata nativa

// Função para atualizar as informações na tela
function atualizarTela() {
    document.getElementById('moedas').innerText = moedas;
    document.getElementById('alimentos').innerText = alimentos;
    document.getElementById('floresta').innerText = floresta;

    // Condição de Derrota: Se a floresta zerar, a fazenda entra em colapso
    if (floresta <= 0) {
        document.getElementById('mensagem').innerText = "❌ FIM DE JOGO! Sem árvores, o solo secou e a fazenda faliu por falta de água e nutrientes.";
        desativarBotoes();
    }
}

// Função para plantar alimentos
function plantarAlimento() {
    if (floresta > 0) {
        alimentos += 20;
        floresta -= 5; // Desmata um pouco para abrir espaço de plantio
        document.getElementById('mensagem').innerText = "🌾 Você preparou a terra e colheu alimentos! A cobertura vegetal diminuiu.";
        atualizarTela();
    }
}

// Função para vender a produção
function venderAlimentos() {
    if (alimentos > 0) {
        let lucro = alimentos * 2; // Cada alimento vale 2 moedas
        moedas += lucro;
        document.getElementById('mensagem').innerText = `💰 Sucesso! Você vendeu a colheita por ${lucro} moedas.`;
        alimentos = 0;
        atualizarTela();
    } else {
        document.getElementById('mensagem').innerText = "⚠️ Você não tem alimentos em estoque para vender!";
    }
}

// Função para investir em reflorestamento
function reflorestar() {
    if (moedas >= 30) {
        if (floresta >= 100) {
            document.getElementById('mensagem').innerText = "🌳 Sua fazenda já está 100% reflorestada e em perfeito equilíbrio!";
            return;
        }
        moedas -= 30;
        floresta += 10;
        if (floresta > 100) floresta = 100; // Limita o máximo a 100%
        
        document.getElementById('mensagem').innerText = "🌳 Ótima escolha! Você plantou árvores nativas, protegendo as nascentes.";
        atualizarTela();
    } else {
        document.getElementById('mensagem').innerText = "❌ Moedas insuficientes! Você precisa de 30 moedas para reflorestar.";
    }
}

// Para o jogo quando o jogador perde
function desativarBotoes() {
    const botoes = document.querySelectorAll('.btn');
    botoes.forEach(botao => botao.disabled = true);
}