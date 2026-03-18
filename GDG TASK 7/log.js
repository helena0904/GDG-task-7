var correctName = "Helena"
var correctPassword = "12345"

var loginBtn = document.getElementById("loginBtn")
var userNameInput = document.getElementById("userName")
var passwordInput = document.getElementById("password")
var message = document.getElementById("message")

loginBtn.onclick = function() {
    var name = userNameInput.value
    var pass = passwordInput.value

    if (name === correctName && pass === correctPassword) {
        message.innerText = "Welcome, " + name + "! You are logged in."
        message.style.color = "green"
    } else {
        message.innerText = "Oops! Name or password is wrong."
        message.style.color = "red"
    }

    userNameInput.value = ""
    passwordInput.value = ""
}