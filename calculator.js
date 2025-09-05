let pressed_button = "";
let last_pressed_button = "";
let display_value = "";
const operator_list = ["+", "-", "x", "÷"];
const number_list = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const buttons = document.querySelectorAll(".button");

function updateDisplay() {
    document.getElementById("calculator-box").textContent = display_value;
}

function isValidExpression(expr) {
    if (!expr) return false;
    if (operator_list.includes(expr.slice(-1))) return false;
    return /[0-9]/.test(expr);
}

function AfterButtonPressed(pressed_button) {
    if (pressed_button === "C") {
        pressed_button = "";
        last_pressed_button = "";
        display_value = "";
        updateDisplay();
        return;
    }

    if (pressed_button === "=") {
        if (isValidExpression(display_value)) {
            FinishCalculation();
            last_pressed_button = "9";
        }
        return;
    }

    if (last_pressed_button === "") {
        EmptyScreen(pressed_button);
    } else if (number_list.includes(last_pressed_button)) {
        if (number_list.includes(pressed_button)) {
            PressedNumber(pressed_button);
        } else if (operator_list.includes(pressed_button)) {
            PressedOperator(pressed_button);
        }
    } else if (operator_list.includes(last_pressed_button)) {
        if (number_list.includes(pressed_button)) {
            PressedNumber(pressed_button);
        }
    }

    last_pressed_button = pressed_button;
}

function EmptyScreen(button) {
    if (number_list.includes(button)) {
        display_value += button;
        updateDisplay();
    }
}

function PressedNumber(button) {
    display_value += button;
    updateDisplay();
}

function PressedOperator(button) {
    if (!operator_list.includes(display_value.slice(-1))) {
        display_value += button;
        updateDisplay();
    }
}

function FinishCalculation() {
    let expr = display_value.replace(/x/g, '*').replace(/÷/g, '/');
    let result = Function('"use strict";return (' + expr + ')')();
    display_value = result.toString();
    updateDisplay();
}

buttons.forEach(function(button) {
    button.addEventListener("click", function(event) {
        pressed_button = event.target.value;
        AfterButtonPressed(pressed_button);
    });
});
