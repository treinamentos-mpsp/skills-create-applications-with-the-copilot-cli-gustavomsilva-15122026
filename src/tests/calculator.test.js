const { spawnSync } = require('child_process');
const { add, subtract, multiply, divide, modulo, exponentiation, squareRoot, calculate } = require('../calculator');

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
  test('resto com números positivos e negativos', () => {
    expect(modulo(10, 3)).toBe(1);
    expect(modulo(-10, 3)).toBe(-1);
    expect(modulo(0, 3)).toBe(0);
  });
  test.each([0, -0])('módulo por %p lança erro', (divisor) => {
    expect(() => modulo(10, divisor)).toThrow('Módulo por zero');
  });
});

describe('exponentiation', () => {
  test('expoentes positivos, negativos e fracionários', () => {
    expect(exponentiation(2, 3)).toBe(8);
    expect(exponentiation(2, -2)).toBe(0.25);
    expect(exponentiation(9, 0.5)).toBe(3);
    expect(exponentiation(-2, 3)).toBe(-8);
    expect(exponentiation(0, 0)).toBe(1);
  });
  test('zero elevado a expoente negativo lança erro', () => {
    expect(() => exponentiation(0, -1)).toThrow();
  });
  test('resultado não real lança erro', () => {
    expect(() => exponentiation(-1, 0.5)).toThrow();
  });
});

describe('square root', () => {
  test('raiz de números positivos e zero', () => {
    expect(squareRoot(9)).toBe(3);
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2)).toBeCloseTo(Math.SQRT2);
  });
  test('raiz de número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('Raiz quadrada de número negativo');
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
    [10, '%', 3, 1],
    [10, 'mod', 3, 1],
    [10, 'modulo', 3, 1],
    [2, '^', 3, 8],
    [2, '**', 3, 8],
    [2, 'pow', 3, 8],
    [2, 'exponentiation', 3, 8],
    [9, 'sqrt', undefined, 3],
    [9, 'squareRoot', undefined, 3],
  ])('%p %s %p = %p', (a, op, b, expected) => {
    expect(calculate(a, op, b)).toBe(expected);
  });

  test('operação desconhecida lança erro', () => {
    expect(() => calculate(1, 'unknown', 2)).toThrow('Operação desconhecida');
    expect(() => calculate(1, 'toString', 2)).toThrow('Operação desconhecida');
  });

  test('divisão por zero via calculate lança erro', () => {
    expect(() => calculate(1, '/', 0)).toThrow('Divisão por zero');
  });

  test('erros das novas operações via calculate', () => {
    expect(() => calculate(1, '%', 0)).toThrow();
    expect(() => calculate(0, '^', -1)).toThrow();
    expect(() => calculate(-1, 'sqrt')).toThrow();
  });
});

describe('CLI', () => {
  const run = (...args) => spawnSync(process.execPath, [require.resolve('../calculator'), ...args], { encoding: 'utf8' });

  test.each([
    [['10', '%', '3'], '1'],
    [['2', '^', '3'], '8'],
    [['9', 'sqrt'], '3'],
    [['9', 'squareRoot'], '3'],
    [['7', '+', '3'], '10'],
  ])('%p retorna %s', (args, expected) => {
    const result = run(...args);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  });

  test.each([
    ['10', '%', '0'],
    ['0', '^', '-1'],
    ['-1', 'sqrt'],
    ['9', 'sqrt', '2'],
    ['9', '+'],
    ['abc', 'sqrt'],
  ])('%p falha para entrada inválida', (...args) => {
    const result = run(...args);
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/Erro:|Uso:/);
  });
});
