const { calcularDano, calcularCura } = require("../src/combate");

describe("Módulo de Combate", () => {
    describe("calcularDano", () => {
        test("deve subtrair o dano da vida atual", () => {
            expect(calcularDano(100, 25)).toBe(75);
        });

        test("a vida não deve ficar abaixo de zero", () => {
            const vidaFinal = calcularDano(30, 50);

            expect(vidaFinal).toBeGreaterThanOrEqual(0);
            expect(vidaFinal).toBe(0);
        });

        test("deve garantir que a vida não fique abaixo de zero", () => {
            const vidaFinal = calcularDano(10, 100);

            expect(vidaFinal).toBeGreaterThanOrEqual(0);
            expect(vidaFinal).toBe(0);
        });

        test("deve reduzir a vida quando o personagem recebe dano", () => {
            expect(calcularDano(100, 20)).toBeLessThan(100);
        });

        test("deve permitir dano igual a zero", () => {
            expect(calcularDano(80, 0)).toBe(80);
        });
    });

    describe("calcularCura", () => {
        test("deve somar a cura à vida atual", () => {
            expect(calcularCura(40, 20, 100)).toBe(60);
        });

        test("a vida não deve ultrapassar a vida máxima", () => {
            const vidaFinal = calcularCura(90, 30, 100);

            expect(vidaFinal).toBeLessThanOrEqual(100);
            expect(vidaFinal).toBe(100);
        });

        test("deve manter a vida máxima quando a cura ultrapassar o limite", () => {
            expect(calcularCura(100, 50, 100)).toBe(100);
        });

        test("deve permitir cura igual a zero", () => {
            expect(calcularCura(70, 0, 100)).toBe(70);
        });
    });
});
