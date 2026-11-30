/** @type {import('jest').Config} */
const config = {
  // Limpa mocks automaticamente entre os testes
  clearMocks: true,

  // Gera relatório de cobertura ao rodar "npm test -- --coverage"
  collectCoverage: false,
  coverageDirectory: "coverage",
  coverageProvider: "v8",

  // Ambiente de execução dos testes
  testEnvironment: "node",

  // Onde o Jest procura os arquivos de teste
  testMatch: ["**/tests/**/*.test.js"],
};

module.exports = config;
