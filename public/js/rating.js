// This is an example script, please modify as needed
const rangeInput = document.getElementById("rating");
const rangeOutput = document.getElementById("rangeValue");

if (rangeInput && rangeOutput) {
  // Set initial value
  rangeOutput.textContent = rangeInput.value;
  
  // Update value on input change
  rangeInput.addEventListener("input", function () {
    rangeOutput.textContent = this.value;
  });
}
