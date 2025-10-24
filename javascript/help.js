function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // check if there is a name and email entered
    if (name === "" || email === "" || message === "") {
        alert("Name, email and message are required");
        console.log("Name and email are required");
        return false;
    }

    // email format varable
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // check if email format is correct
    if (!emailRegex.test(email)) {
        // tell the user there needs to be a name and an email
        alert("Please enter a valid email address");
        console.log("Please enter a valid email address");
        return false;
    }

    return true;
}