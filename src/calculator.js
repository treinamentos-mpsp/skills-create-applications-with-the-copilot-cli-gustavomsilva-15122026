#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (+)  : soma de dois números
 *   - subtraction    (-)  : subtração de dois números
 *   - multiplication (*)  : multiplicação de dois números
 *   - division       (/)  : divisão de dois números (divisão por zero é erro)
 *   - modulo         (%)  : resto da divisão de a por b (b zero é erro)
 *   - power          (**) : base elevada a um expoente
 *   - square root    (sqrt): raiz quadrada de um número (negativo é erro)
 *
 * Uso:
 *   node src/calculator.js <numero1> <operacao> <numero2>
 *   Exemplos:
 *     node src/calculator.js 7 + 3
 *     node src/calculator.js 7 add 3
 *     node src/calculator.js 8 / 2
 *     node src/calculator.js 10 % 3
 *     node src/calculator.js 2 ** 8
 *     node src/calculator.js 16 sqrt
 */

/** Addition: retorna a + b. */
function add(a, b) {
  return a + b;
}

/** Subtraction: retorna a - b. */
function subtract(a, b) {
  return a - b;
}

/** Multiplication: retorna a * b. */
function multiply(a, b) {
  return a * b;
}

/** Division: retorna a / b; lança erro se b for zero. */
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

/** Modulo: retorna o resto de a / b; lança erro se b for zero. */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

/** Power: retorna base elevada a exponent. */
function power(base, exponent) {
  return base ** exponent;
}

/** Square root: retorna a raiz quadrada de n; lança erro se n for negativo. */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  '+': add, add, addition: add,
  '-': subtract, sub: subtract, subtract, subtraction: subtract,
  '*': multiply, x: multiply, mul: multiply, multiply, multiplication: multiply,
  '/': divide, div: divide, divide, division: divide,
  '%': modulo, mod: modulo, modulo,
  '**': power, pow: power, power,
};

const unaryOperations = {
  sqrt: squareRoot, squareRoot,
};

/** Executa a operação informada sobre dois números. */
function calculate(a, op, b) {
  if (unaryOperations[op]) {
    return unaryOperations[op](a);
  }
  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação desconhecida: "${op}". Use +, -, *, /, %, **, sqrt.`);
  }
  return fn(a, b);
}

function main(argv) {
  const [rawA, op, rawB] = argv;
  const unary = argv.length === 2 && unaryOperations[op];
  if (argv.length !== 3 && !unary) {
    console.error('Uso: node src/calculator.js <numero1> <operacao> <numero2>');
    console.error('     node src/calculator.js <numero> sqrt');
    console.error('Operações: + (addition), - (subtraction), * (multiplication), / (division),');
    console.error('           % (modulo), ** (power), sqrt (square root)');
    process.exit(1);
  }
  const a = Number(rawA);
  const b = unary ? 0 : Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números.');
    process.exit(1);
  }
  try {
    console.log(calculate(a, op, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };
