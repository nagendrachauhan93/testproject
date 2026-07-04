const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');

let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateDisplay(value) {
  display.textContent = value;
}

function clearCalculator() {
  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
  updateDisplay('0');
}

function appendNumber(number) {
  const currentValue = display.textContent;

  if (waitingForSecondValue) {
    updateDisplay(number);
    waitingForSecondValue = false;
    return;
  }

  if (currentValue === '0' && number !== '.') {
    updateDisplay(number);
  } else if (currentValue === '0' && number === '.') {
    updateDisplay('0.');
  } else if (currentValue.includes('.') && number === '.') {
    return;
  } else {
    updateDisplay(currentValue + number);
  }
}

function setOperator(nextOperator) {
  const currentValue = Number(display.textContent);

  if (firstValue === null) {
    firstValue = currentValue;
  } else if (operator) {
    const result = calculate(firstValue, currentValue, operator);
    firstValue = result;
    updateDisplay(String(result));
  }

  operator = nextOperator;
  waitingForSecondValue = true;
}

function calculate(first, second, currentOperator) {
  switch (currentOperator) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case '/':
      if (second === 0) {
        return 'Error';
      }
      return first / second;
    case '%':
      return first % second;
    default:
      return second;
  }
}

function evaluate() {
  if (operator === null || firstValue === null) {
    return;
  }

  const secondValue = Number(display.textContent);
  const result = calculate(firstValue, secondValue, operator);

  if (result === 'Error') {
    updateDisplay('Error');
  } else {
    updateDisplay(String(result));
  }

  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
}

numberButtons.forEach((button) => {
  button.addEventListener('click', () => appendNumber(button.dataset.num));
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => setOperator(button.dataset.op));
});

clearButton.addEventListener('click', clearCalculator);
equalsButton.addEventListener('click', evaluate);
