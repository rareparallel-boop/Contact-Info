"use strict";
const getElement = selector => document.querySelector(selector);

window.onload = () => {
    const form = getElement("#contact_form");

    const name = getElement("#name");
    const email = getElement("#email");
    const phone = getElement("#phone");
    const zip = getElement("#zip");
    const dob = getElement("#dob");

    const nameError = name.nextElementSibling;
    const emailError = email.nextElementSibling;
    const phoneError = phone.nextElementSibling;
    const zipError = zip.nextElementSibling;
    const dobError = dob.nextElementSibling;

    const clearErrors = () => {
        nameError.textContent = "";
        emailError.textContent = "";
        phoneError.textContent = "";
        zipError.textContent = "";
        dobError.textContent = "";
    };

    form.addEventListener("submit", event => {

        clearErrors();

        let isValid = true;

        if (name.value.trim() === "") {
            nameError.textContent = "Name is required.";
            isValid = false;
        }

        if (email.value.trim() === "" && phone.value.trim() === "") {
            emailError.textContent = "Enter an email or phone number.";
            phoneError.textContent = "Enter an email or phone number.";
            isValid = false;
        }

        if (!/^\d{5}$/.test(zip.value)) {
            zipError.textContent = "ZIP code must be 5 digits.";
            isValid = false;
        }

        if (dob.value === "") {
            dobError.textContent = "Date of birth is required.";
            isValid = false;
        }
        else {
            const birthDate = new Date(dob.value + "T00:00:00");
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            if (birthDate >= today) {
                dobError.textContent = "Date of birth must be a past date.";
                isValid = false;
            }
        }

        if (!isValid) {
            event.preventDefault();
        }
    });

    getElement("#reset").addEventListener("click", () => {
        clearErrors();
    });
};
