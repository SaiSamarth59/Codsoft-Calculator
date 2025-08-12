document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    
    let currentInput = '';
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');
            
            if (value === 'C') {
                currentInput = '';
                display.value = '';
            } else if (value === '=') {
                try {
                    display.value = calculate(currentInput);
                    currentInput = display.value;
                } catch (error) {
                    display.value = 'Error';
                    currentInput = '';
                }
            } else {
                currentInput += value;
                display.value = currentInput;
            }
        });
    });
    
    function calculate(expression) {
        // Simple parser using loop and if-else for operations
        const operators = ['+', '-', '*', '/'];
        let numbers = [];
        let ops = [];
        let num = '';
        
        // Loop through each character to parse numbers and operators
        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];
            if (!isNaN(char) || char === '.') {
                num += char;
            } else if (operators.includes(char)) {
                if (num !== '') {
                    numbers.push(parseFloat(num));
                    num = '';
                }
                ops.push(char);
            }
        }
        if (num !== '') numbers.push(parseFloat(num));
        
        // Perform calculations using if-else for each operator (handles one operation at a time)
        let result = numbers[0];
        for (let i = 0; i < ops.length; i++) {
            const op = ops[i];
            const nextNum = numbers[i + 1];
            if (op === '+') {
                result += nextNum;
            } else if (op === '-') {
                result -= nextNum;
            } else if (op === '*') {
                result *= nextNum;
            } else if (op === '/') {
                if (nextNum === 0) throw new Error('Division by zero');
                result /= nextNum;
            }
        }
        return result;
    }
});