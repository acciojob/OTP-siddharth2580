const inputs = Array.from(document.querySelectorAll(".code"));

inputs.forEach((input, idx) => {
  input.addEventListener("input", (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "");

    if (!digitsOnly) {
      e.target.value = "";
      return;
    }

    e.target.value = digitsOnly[0];

    if (idx < inputs.length - 1) {
      inputs[idx + 1].focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
      if (e.target.value) {
        e.target.value = "";
        if (idx > 0) {
          inputs[idx - 1].focus();
        }
      } else if (idx > 0) {
        inputs[idx - 1].value = "";
        inputs[idx - 1].focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputs[idx - 1].focus();
    } else if (e.key === "ArrowRight" && idx < inputs.length - 1) {
      inputs[idx + 1].focus();
    }
  });
});