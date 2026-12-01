let nameInput = document.getElementById("nameInput");
let emailInput = document.getElementById("emailInput");
let message = document.getElementById("textArea");
let submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (
    nameInput.value === "" ||
    emailInput.value === "" ||
    textArea.value === ""
  ) {
    alert("Plz Fill the all input!");
    return;
  } else alert("Your data is successfully recorded!");

  console.log(`your Name is: ${nameInput.value}`);
  console.log(`your Email is: ${emailInput.value}`);
  console.log(`your Messgage is: ${message.value}`);
});
