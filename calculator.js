let display = document.getElementById('display');

/**
 * Append a number to the display
 * @param {string} number - The number to append
 */
function appendNumber(number) {
    if (number === '.' && display.value.includes('.')) {
        return;
    }
    display.value += number;
}

/**
 * Append an operator to the display
 * @param {string} operator - The operator to append (+, -, *, /, %)
 */
function appendOperator(operator) {
    const lastChar = display.value[display.value.length - 1];
    
    if (display.value === '') {
        return;
    }
    
    if ('+-*/%'.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

/**
 * Clear the display
 */
function clearDisplay() {
    display.value = '';
}

/**
 * Delete the last character from the display
 */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/**
 * Calculate the result of the expression in the display
 */
function calculate() {
    try {
        const result = eval(display.value);
        
        if (result === undefined || result === null) {
            display.value = 'Error';
            return;
        }
        
        display.value = Math.round(result * 100000000) / 100000000;
    } catch (error) {
        display.value = 'Error';
    }
}

/**
 * Allow keyboard input
 */
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === '%') {
        appendOperator('%');
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
