// KAIO FÁBIO DE SOUZA SILVA

const { conjurarFeitico, dividirDanoMagico } = require("../src/magia");

describe("Módulo de Magia - conjurarFeitico", () => {
  test("consome a Mana corretamente quando há Mana suficiente", () => {
    expect(conjurarFeitico(100, 30)).toBe(70);
  });

  test("permite conjurar quando a Mana é exatamente igual ao custo", () => {
    expect(conjurarFeitico(50, 50)).toBe(0);
  });

  test("não lança erro quando há Mana suficiente", () => {
    expect(() => conjurarFeitico(100, 30)).not.toThrow();
  });

  test("lança erro quando a Mana é insuficiente", () => {
    expect(() => conjurarFeitico(10, 50)).toThrow();
  });

  test("lança erro com a mensagem exata 'Mana insuficiente'", () => {
    expect(() => conjurarFeitico(10, 50)).toThrow("Mana insuficiente");
  });

  test("lança um objeto Error quando a Mana é insuficiente", () => {
    expect(() => conjurarFeitico(0, 1)).toThrow(Error);
  });

  test("a mensagem de erro corresponde ao padrão esperado (regex)", () => {
    expect(() => conjurarFeitico(5, 20)).toThrow(/insuficiente/i);
  });

  test("lança erro para valores negativos", () => {
    expect(() => conjurarFeitico(-10, 5)).toThrow("Valores inválidos");
    expect(() => conjurarFeitico(10, -5)).toThrow("Valores inválidos");
  });

  test("lança erro para valores que não são números", () => {
    expect(() => conjurarFeitico("100", 30)).toThrow("Valores inválidos");
    expect(() => conjurarFeitico(100, undefined)).toThrow("Valores inválidos");
  });
});

describe("Módulo de Magia - dividirDanoMagico", () => {
  test("divide o dano igualmente entre os alvos", () => {
    expect(dividirDanoMagico(100, 4)).toBe(25);
  });

  test("com um único alvo, ele recebe o dano total", () => {
    expect(dividirDanoMagico(80, 1)).toBe(80);
  });

  test("lança erro ao tentar dividir o dano por zero alvos", () => {
    expect(() => dividirDanoMagico(100, 0)).toThrow();
  });

  test("lança erro com a mensagem exata para zero alvos", () => {
    expect(() => dividirDanoMagico(100, 0)).toThrow(
      "Não é possível dividir o dano por zero alvos"
    );
  });

  test("lança um objeto Error para zero alvos", () => {
    expect(() => dividirDanoMagico(100, 0)).toThrow(Error);
  });

  test("a mensagem de erro corresponde ao padrão esperado (regex)", () => {
    expect(() => dividirDanoMagico(50, 0)).toThrow(/zero alvos/);
  });

  test("lança erro para número de alvos negativo", () => {
    expect(() => dividirDanoMagico(100, -2)).toThrow("Valores inválidos");
  });

  test("lança erro para dano negativo", () => {
    expect(() => dividirDanoMagico(-100, 2)).toThrow("Valores inválidos");
  });

  test("lança erro para valores que não são números", () => {
    expect(() => dividirDanoMagico("100", 2)).toThrow("Valores inválidos");
    expect(() => dividirDanoMagico(100, null)).toThrow("Valores inválidos");
  });
});
