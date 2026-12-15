const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo com negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('números grandes', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('número menos ele mesmo', () => expect(subtract(5, 5)).toBe(0));
  test('subtrair negativo', () => expect(subtract(5, -3)).toBe(8));
  test('decimais', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplicar por zero', () => expect(multiply(9, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiply(9, 1)).toBe(9));
  test('sinais diferentes', () => expect(multiply(-4, 3)).toBe(-12));
  test('dois negativos', () => expect(multiply(-4, -3)).toBe(12));
  test('decimais', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('sinais diferentes', () => expect(divide(-10, 2)).toBe(-5));
  test('dois negativos', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(10, 0)).toThrow('Divisão por zero');
  });
  test('zero dividido por zero lança erro', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('divisão exata resulta em 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo mantém o sinal', () => expect(modulo(-5, 3)).toBe(-2));
  test('divisor negativo', () => expect(modulo(5, -3)).toBe(2));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero resulta em 1', () => expect(power(5, 0)).toBe(1));
  test('expoente um', () => expect(power(7, 1)).toBe(7));
  test('base zero', () => expect(power(0, 5)).toBe(0));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('base negativa com expoente ímpar', () => expect(power(-2, 3)).toBe(-8));
  test('base negativa com expoente par', () => expect(power(-2, 2)).toBe(4));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
});

describe('square root', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('resultado decimal', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('entrada decimal', () => expect(squareRoot(0.25)).toBe(0.5));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-4)).toThrow('Raiz quadrada de número negativo');
  });
});

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
    [2, 'addition', 3, 5],
    [10, 'subtraction', 4, 6],
    [45, 'multiplication', 2, 90],
    [20, 'division', 5, 4],
    [5, '%', 2, 1],
    [5, 'modulo', 2, 1],
    [2, '**', 3, 8],
    [2, 'power', 3, 8],
    [16, 'sqrt', undefined, 4],
    [16, 'squareRoot', undefined, 4],
  ])('%p %s %p = %p', (a, op, b, expected) => {
    expect(calculate(a, op, b)).toBe(expected);
  });

  test('operação desconhecida lança erro', () => {
    expect(() => calculate(1, '&', 2)).toThrow('Operação desconhecida');
  });

  test('módulo por zero via calculate lança erro', () => {
    expect(() => calculate(1, '%', 0)).toThrow('Módulo por zero');
  });

  test('raiz quadrada negativa via calculate lança erro', () => {
    expect(() => calculate(-1, 'sqrt')).toThrow('Raiz quadrada');
  });

  test('divisão por zero via calculate lança erro', () => {
    expect(() => calculate(1, '/', 0)).toThrow('Divisão por zero');
  });
});
