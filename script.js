const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const signInDialog = document.getElementById("sign-in-dialog");
const closeDialogButton = document.getElementById("dialog-close");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

let isSwitching = false;

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    signInDialog.showModal();
});

closeDialogButton.addEventListener("click", function() {
    signInDialog.close();
});

function switchForm(currentForm, nextForm) {
    if (isSwitching || currentForm === nextForm) {
        return;
    }

    isSwitching = true;

    currentForm.classList.remove("active");
    currentForm.classList.add("exit");

    setTimeout(() => {
        currentForm.classList.remove("exit");
        currentForm.style.display = "none";

        nextForm.style.display = "block";

        requestAnimationFrame(() => {
            nextForm.classList.add("active");

            setTimeout(() => {
                isSwitching = false;
            }, 400);
        });
    }, 400);
}

showSignup.addEventListener("click", function(e) {
    e.preventDefault();
    switchForm(loginForm, signupForm);
});

showLogin.addEventListener("click", function(e) {
    e.preventDefault();
    switchForm(signupForm, loginForm);
});