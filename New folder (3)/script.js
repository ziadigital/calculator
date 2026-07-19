// ===============================
// PROFESSIONAL CALCULATOR
// ===============================

let display = document.getElementById('result');
let previousDisplay = document.getElementById('previousOperand');
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && num !== '.') {
            currentInput = num;
        } else if (num === '.' && currentInput.includes('.')) {
            return;
        } else {
            currentInput += num;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operation = op;
    shouldResetDisplay = true;
    updateDisplay();
}

function calculate() {
    if (operation === null || shouldResetDisplay) {
        return;
    }
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch(operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = 'Error';
                operation = null;
                previousInput = '';
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    currentInput = Math.round(result * 100000000) / 100000000; // Avoid floating point errors
    operation = null;
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentInput;
    
    // Update previous operand display
    if (operation && previousInput) {
        let operatorSymbol = '';
        switch(operation) {
            case '+': operatorSymbol = '+'; break;
            case '-': operatorSymbol = '−'; break;
            case '*': operatorSymbol = '×'; break;
            case '/': operatorSymbol = '÷'; break;
        }
        previousDisplay.textContent = `${previousInput} ${operatorSymbol}`;
    } else {
        previousDisplay.textContent = '';
    }
}

