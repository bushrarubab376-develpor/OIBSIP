
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentOperand.textContent = currentInput;
}

function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    operator = null;
    shouldReset = false;
    previousOperand.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

function appendNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    firstOperand = parseFloat(currentInput);
    operator = selectedOperator;
    shouldReset = true;

    previousOperand.textContent = `${currentInput} ${operator}`;
}

function calculate() {
    if (operator === null || firstOperand === null) return;

    const secondOperand = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstOperand + secondOperand;
            break;

        case "−":
            result = firstOperand - secondOperand;
            break;

        case "×":
            result = firstOperand * secondOperand;
            break;

        case "÷":
            if (secondOperand === 0) {
                currentInput = "Error";
                previousOperand.textContent = "Cannot divide by zero";
                firstOperand = null;
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }

            result = firstOperand / secondOperand;
            break;

        default:
            return;
    }

    if (!Number.isFinite(result)) {
        currentInput = "Error";
    } else {
        currentInput = String(Number(result.toFixed(8)));
    }

    previousOperand.textContent = "";
    firstOperand = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}

// Event listeners for all buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {

        if (button.dataset.number !== undefined) {
            appendNumber(button.dataset.number);
        }

        if (button.dataset.operator) {
            chooseOperator(button.dataset.operator);
        }

        if (button.dataset.action === "clear") {
            clearCalculator();
        }

        if (button.dataset.action === "delete") {
            deleteNumber();
        }

        if (button.dataset.action === "calculate") {
            calculate();
        }
    });
});

updateDisplay();
