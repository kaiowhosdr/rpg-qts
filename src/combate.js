// Desenvolvido por: Sara Luiza dos Santos Martins

function calcularDano(vidaAtual, dano) {
    validarNumeroNaoNegativo(vidaAtual, "vidaAtual");
    validarNumeroNaoNegativo(dano, "dano");

    return Math.max(0, vidaAtual - dano);
}

function calcularCura(vidaAtual, cura, vidaMaxima) {
    validarNumeroNaoNegativo(vidaAtual, "vidaAtual");
    validarNumeroNaoNegativo(cura, "cura");
    validarNumeroNaoNegativo(vidaMaxima, "vidaMaxima");

    if (vidaAtual > vidaMaxima) {
        throw new RangeError("A vida atual não pode ser maior que a vida máxima.");
    }

    return Math.min(vidaMaxima, vidaAtual + cura);
}

function validarNumeroNaoNegativo(valor, nome) {
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
        throw new TypeError(nome + " deve ser um número válido e não negativo.");
    }
}

module.exports = {
    calcularDano,
    calcularCura
};
