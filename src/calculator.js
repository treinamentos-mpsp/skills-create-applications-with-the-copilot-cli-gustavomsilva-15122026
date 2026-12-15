#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (+)  : soma de dois números
 *   - subtraction    (-)  : subtração de dois números
 *   - multiplication (*)  : multiplicação de dois números
 *   - division       (/)  : divisão de dois números (divisão por zero é erro)
 *   - modulo         (%)  : resto da divisão (divisão por zero é erro)
 *   - exponentiation (^)  : potenciação
 *   - square root  (sqrt): raiz quadrada de um número não negativo
 *
 * Uso:
 *   node src/calculator.js <numero1> <operacao> <numero2>
 *   node src/calculator.js <numero> sqrt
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

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

function exponentiation(a, b) {
  if (a === 0 && b < 0) {
    throw new Error('Zero não pode ser elevado a um expoente negativo.');
  }
  const result = a ** b;
  if (Number.isNaN(result)) {
    throw new Error('Potenciação não possui resultado real.');
  }
  return result;
}

function squareRoot(a) {
  if (a < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(a);
}

const operations = {
  '+': add, add, addition: add,
  '-': subtract, sub: subtract, subtract, subtraction: subtract,
  '*': multiply, x: multiply, mul: multiply, multiply, multiplication: multiply,
  '/': divide, div: divide, divide, division: divide,
  '%': modulo, mod: modulo, modulo,
  '^': exponentiation, '**': exponentiation, pow: exponentiation, exponentiation,
  sqrt: squareRoot, squareRoot,
};

/** Executa a operação informada sobre dois números. */
function calculate(a, op, b) {
  if (!Object.hasOwn(operations, op)) {
    throw new Error(`Operação desconhecida: "${op}". Use +, -, *, /, %, ^, ** ou sqrt.`);
  }
  return operations[op](a, b);
}

function main(argv) {
  const [rawA, op, rawB] = argv;
  const isSquareRoot = op === 'sqrt' || op === 'squareRoot';
  if (argv.length !== (isSquareRoot ? 2 : 3)) {
    console.error('Uso: node src/calculator.js <numero1> <operacao> <numero2>');
    console.error('     node src/calculator.js <numero> sqrt');
    console.error('Operações: + (addition), - (subtraction), * (multiplication), / (division), % (modulo), ^ ou ** (exponentiation), sqrt (square root)');
    process.exit(1);
  }
  const a = Number(rawA);
  const b = isSquareRoot ? undefined : Number(rawB);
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

module.exports = { add, subtract, multiply, divide, modulo, exponentiation, squareRoot, calculate };
