function login() {
    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (role === "" || username === "" || password === "") {
        document.getElementById("error").innerText = "Please fill all fields";
        return;
    }

    if (role === "admin") {
        window.location.href = "admin.html";
    } else if (role === "student") {
        window.location.href = "student.html";
    }
}

function generateReport() {
    alert("📄 Learning Outcome Report Generated Successfully!");
}
