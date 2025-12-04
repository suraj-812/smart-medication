document.addEventListener("DOMContentLoaded", function () {

    // Signup Code
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("name").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let email = document.getElementById("email").value.trim();
            let password = document.getElementById("password").value.trim();
            let confirmPassword = document.getElementById("confirmPassword").value.trim();

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            let userData = {
                name: name,
                phone: phone,
                email: email,
                password: password
            };

            localStorage.setItem("userData", JSON.stringify(userData));
            alert("Registration Successful!");
            window.location.href = "index.html";
        });
    }

    // Login Code
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let email = document.getElementById("loginEmail").value.trim();
            let password = document.getElementById("loginPassword").value.trim();

            let storedUser = localStorage.getItem("userData");

            if (!storedUser) {
                alert("Please Signup First!");
                return;
            }

            let user = JSON.parse(storedUser);

            if (email === user.email && password === user.password) {
                alert("Login Successful!");
                window.location.href = "dashboard.html";
            } else {
                alert("Invalid Email or Password!");
            }
        });
    }
});
