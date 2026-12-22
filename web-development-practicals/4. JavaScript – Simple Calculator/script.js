"use strict";

const firstInput = document.getElementById("first-number");
const secondInput = document.getElementById("second-number");
const resultElement = document.getElementById("result");

function calculate(operation) {
  // Check for empty fields before converting the input values to numbers.
  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    resultElement.textContent = "Please enter both numbers.";
    return;
  }

  const firstNumber = Number(firstInput.value);
  const secondNumber = Number(secondInput.value);
  let result;

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    resultElement.textContent = "Please enter valid numbers.";
    return;
  }

  switch (operation) {
    case "add":
      result = firstNumber + secondNumber;
      break;
    case "subtract":
      result = firstNumber - secondNumber;
      break;
    case "multiply":
      result = firstNumber * secondNumber;
      break;
    case "divide":
      if (secondNumber === 0) {
        resultElement.textContent = "Division by zero is not allowed.";
        return;
      }
      result = firstNumber / secondNumber;
      break;
    default:
      resultElement.textContent = "Unknown operation.";
      return;
  }

  resultElement.textContent = `Result: ${result}`;
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});
