# Sistema Base de RPG — Módulo de Combate

Parte do trabalho final de Qualidade e Teste de Software.

## Estrutura

- `src/combate.js`: funções para calcular dano e cura.
- `tests/combate.test.js`: testes automatizados com Jest.

## Requisitos

- Node.js e npm instalados.

## Como executar

No terminal, dentro desta pasta, execute:

```bash
npm install
npm test
```

## Regras implementadas

- `calcularDano(vidaAtual, dano)`: subtrai o dano e impede que a vida fique abaixo de zero.
- `calcularCura(vidaAtual, cura, vidaMaxima)`: soma a cura e impede que a vida ultrapasse o máximo.

As funções também rejeitam valores inválidos ou negativos.
