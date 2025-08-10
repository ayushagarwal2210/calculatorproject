// script.js
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

function updateDisplay() {
  display.value = currentInput;
}

function calculate() {
  try {
    currentInput = eval(currentInput).toString();
  } catch (error) {
    currentInput = "Error";
  }
  updateDisplay();
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-key");

    if (key === "C") {
      currentInput = "";
    } else if (key === "Backspace") {
      currentInput = currentInput.slice(0, -1);
    } else if (key === "Enter") {
      calculate();
      return;
    } else {
      currentInput += key;
    }
    updateDisplay();
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789+-*/.=EnterBackspace";
  if (allowedKeys.includes(e.key)) {
    if (e.key === "Enter") {
      calculate();
    } else if (e.key === "Backspace") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    } else if (e.key === "=") {
      calculate();
    } else {
      currentInput += e.key;
      updateDisplay();
    }
  } else if (e.key === "c" || e.key === "C") {
    currentInput = "";
    updateDisplay();
  }
});
