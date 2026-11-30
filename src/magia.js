// KAIO FÁBIO DE SOUZA SILVA

/**
 * Conjura um feitiço consumindo Mana.
 * @param {number} manaAtual - Mana disponível do personagem.
 * @param {number} custoFeitico - Custo de Mana do feitiço.
 * @returns {number} Mana restante após conjurar.
 * @throws {Error} "Mana insuficiente" se manaAtual < custoFeitico.
 */
function conjurarFeitico(manaAtual, custoFeitico) {
  if (typeof manaAtual !== "number" || typeof custoFeitico !== "number") {
    throw new Error("Valores inválidos");
  }
  if (manaAtual < 0 || custoFeitico < 0) {
    throw new Error("Valores inválidos");
  }
  if (manaAtual < custoFeitico) {
    throw new Error("Mana insuficiente");
  }
  return manaAtual - custoFeitico;
}

/**
 * Divide o dano mágico total entre os alvos atingidos.
 * @param {number} danoTotal - Dano mágico total.
 * @param {number} numeroAlvos - Quantidade de alvos.
 * @returns {number} Dano recebido por cada alvo.
 * @throws {Error} "Não é possível dividir o dano por zero alvos" se numeroAlvos === 0.
 */
function dividirDanoMagico(danoTotal, numeroAlvos) {
  if (typeof danoTotal !== "number" || typeof numeroAlvos !== "number") {
    throw new Error("Valores inválidos");
  }
  if (numeroAlvos === 0) {
    throw new Error("Não é possível dividir o dano por zero alvos");
  }
  if (numeroAlvos < 0 || danoTotal < 0) {
    throw new Error("Valores inválidos");
  }
  return danoTotal / numeroAlvos;
}

module.exports = { conjurarFeitico, dividirDanoMagico };
