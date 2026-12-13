
const form = document.querySelector("#signupForm");

const name = document.querySelector("#name");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");

const success = document.querySelector("#success");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // - - - - - Clear previous messages - - - - -

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    success.textContent = "";

    let isValid = true;

    // - - - - - Name validation - - - - - 

    if (name.value.trim() === "") {
        nameError.textContent = "name is required";
        isValid = false;
    }

    // - - - - - Email validation - - - - - 

    if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "enter a valid email";
        isValid = false;
    }

    // - - - - - Password validation - - - - - 

    if (password.value.length < 8) {
        passwordError.textContent = "password must be at least 8 characters";
        isValid = false;
    }

    // - - - - - Final result - - - - - 
    
    if (isValid) {
        success.textContent = "Signup Successful!";
        console.log("Name:", name.value.trim());
        console.log("Email:", email.value.trim());
    }

});
