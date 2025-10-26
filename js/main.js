document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".formulario");

    if (formulario) {
        formulario.addEventListener("submit", (e) => {
            e.preventDefault();

            const campos = ["nombre", "apellido", "whatsapp", "correo", "mensaje"];

            console.log("DATOS DEL FORMULARIO");

            campos.forEach((campo) => {
                const input = document.getElementById(campo);
                if (input) {
                    console.log(`${campo.charAt(0).toUpperCase() + campo.slice(1)}:`, input.value);
                }
            });
            formulario.reset();
        });
    }
});
