#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (+)  : soma de dois números
 *   - subtraction    (-)  : subtração de dois números
 *   - multiplication (*)  : multiplicação de dois números
 *   - division       (/)  : divisão de dois números (divisão por zero é erro)
 *
 * Uso:
 *   node src/calculator.js <numero1> <operacao> <numero2>
 *   Exemplos:
 *     node src/calculator.js 7 + 3
 *     node src/calculator.js 7 add 3
 *     node src/calculator.js 8 / 2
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

const operations = {
  '+': add, add, addition: add,
  '-': subtract, sub: subtract, subtract, subtraction: subtract,
  '*': multiply, x: multiply, mul: multiply, multiply, multiplication: multiply,
  '/': divide, div: divide, divide, division: divide,
};

/** Executa a operação informada sobre dois números. */
function calculate(a, op, b) {
  const fn = operations[op];
  if (!fn) {
    throw new Error(`Operação desconhecida: "${op}". Use +, -, *, / .`);
  }
  return fn(a, b);
}

function main(argv) {
  const [rawA, op, rawB] = argv;
  if (argv.length !== 3) {
    console.error('Uso: node src/calculator.js <numero1> <operacao> <numero2>');
    console.error('Operações: + (addition), - (subtraction), * (multiplication), / (division)');
    process.exit(1);
  }
  const a = Number(rawA);
  const b = Number(rawB);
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

module.exports = { add, subtract, multiply, divide, calculate };
