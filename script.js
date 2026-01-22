const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

// Update tampilan
function updateDisplay() {
    display.textContent = currentInput;
}

// Reset kalkulator
function clearAll() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Input angka
function inputNumber(number) {
    if (currentInput === "0" || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput += number;
    }
}

// Input desimal
function inputDecimal() {
    if (!currentInput.includes(".")) {
        currentInput += ".";
    }
}

// Pilih operator
function chooseOperator(op) {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

// Hitung hasil
function calculate() {
    if (operator === null || shouldResetDisplay) return;

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    switch (operator) {
        case "+":
            result = prev + current;
            break;
        case "−":
            result = prev - current;
            break;
        case "×":
            result = prev * current;
            break;
        case "÷":
            result = current === 0 ? "Error" : prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = null;
    previousInput = null;
    updateDisplay();
}

// Event klik tombol
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (!isNaN(value)) {
            inputNumber(value);
            updateDisplay();
        } else if (value === ".") {
            inputDecimal();
            updateDisplay();
        } else if (value === "AC") {
            clearAll();
        } else if (value === "+/-") {
            currentInput = (parseFloat(currentInput) * -1).toString();
            updateDisplay();
        } else if (value === "%") {
            currentInput = (parseFloat(currentInput) / 100).toString();
            updateDisplay();
        } else if (value === "=") {
            calculate();
        } else {
            chooseOperator(value);
        }
    });
});

// Tampilan awal
updateDisplay();
