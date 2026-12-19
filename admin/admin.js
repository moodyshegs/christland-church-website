
document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("login-form");
    const loginMessage = document.getElementById("login-message");

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        loginMessage.textContent =
            "Authentication is being connected. Please try again later.";

        loginMessage.style.color = "#98772a";

    });

});
