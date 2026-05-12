let intento = 3;

function Login() {

    let user = document.getElementById("user").value;
    let password = document.getElementById("password").value;

    if (intento > 0) {
        if (user === "sophia" && password === "123") {
            document.getElementById("mensaje").textContent = "Bienvenido al sistema";
        } else {
            intento--;
            document.getElementById("intentos").textContent = "Le quedan " + intento + " intentos";
            if (intento == 0) {
                document.getElementById("mensaje").textContent = "Su cuenta se ha bloqueado";
            }
        }

    }
}