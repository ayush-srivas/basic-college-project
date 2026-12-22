"use strict";

const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Thank you for visiting my portfolio. Have a wonderful day!";
});
