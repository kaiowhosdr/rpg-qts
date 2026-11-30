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
# RPG - Qualidade e Teste de Software

Trabalho Final da disciplina de Qualidade e Teste de Software (IF Sudeste MG - Campus Juiz de Fora).

Módulo central de um jogo de RPG, testado com **Jest**.

## Módulos

| Módulo | Arquivo | Aluno |
|--------|---------|-------|
| Combate | `src/combate.js` | Aluno 1 |
| Inventário | `src/inventario.js` | Aluno 2 |
| Magia | `src/magia.js` | Aluno 3 |
| Ficha de Personagem | `src/ficha.js` | Aluno 4 |
| Validação e XP | `src/validacao.js` | Aluno 5 |

## Como rodar

```bash
npm install
npm test
```

Para ver a cobertura:

```bash
npm test -- --coverage
```

## Integrantes

- Aluno 1 - SARA LUIZA DOS SANTOS MARTINS
- Aluno 2 - NOME COMPLETO
- Aluno 3 - KAIO FABIO DE SOUZA SILVA
- Aluno 4 - NOME COMPLETO
- Aluno 5 - NOME COMPLETO

## Regras implementadas

- `calcularDano(vidaAtual, dano)`: subtrai o dano e impede que a vida fique abaixo de zero.
- `calcularCura(vidaAtual, cura, vidaMaxima)`: soma a cura e impede que a vida ultrapasse o máximo.

As funções também rejeitam valores inválidos ou negativos.
