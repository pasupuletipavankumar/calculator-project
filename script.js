let display = document.getElementById("display");
let buttons = document.querySelectorAll(".button");

buttons.forEach(function(btn) {
  btn.addEventListener("click", function() {

    let value = btn.textContent.trim();

    // CLEAR
    if (value === "C") {
      display.value = "";
    }

    // CALCULATE
    else if (value === "=") {
      try {
        if (display.value === "") return;

        let expression = display.value
          .replace(/÷/g, "/")
          .replace(/x/g, "*");   // FIX HERE

        display.value = eval(expression);
      } catch {
        display.value = "Error";
      }
    }

    // PREVENT DOUBLE OPERATORS
    else if (["+", "-", "x", "÷", "*", "/"].includes(value)) {
      let lastChar = display.value.slice(-1);

      if (["+", "-", "x", "÷", "*", "/"].includes(lastChar)) {
        return;
      }

      display.value += value;
    }

    // NORMAL INPUT
    else {
      display.value += value;
    }

  });
});