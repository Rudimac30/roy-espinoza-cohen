document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".main-nav a").forEach((item) => item.classList.remove("active"));
        if (link.closest(".main-nav")) {
            link.classList.add("active");
        }
    });
});

const bookingForm = document.querySelector("#bookingForm");
let selectedChannel = "whatsapp";

if (bookingForm) {
    bookingForm.querySelectorAll("button[data-channel]").forEach((button) => {
        button.addEventListener("click", () => {
            selectedChannel = button.dataset.channel || "whatsapp";
        });
    });

    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#bookingName")?.value.trim() || "No indicado";
        const email = document.querySelector("#bookingEmail")?.value.trim() || "No indicado";
        const interest = document.querySelector("#bookingInterest")?.value || "No indicado";
        const message = document.querySelector("#bookingMessage")?.value.trim() || "Deseo recibir información.";
        const appointmentMessage = [
            "Hola Roy, quiero reservar una cita.",
            `Nombre: ${name}`,
            `Correo: ${email}`,
            `Interés: ${interest}`,
            `Mensaje: ${message}`
        ].join("\n");

        if (selectedChannel === "email") {
            const subject = encodeURIComponent(`Solicitud de cita - ${interest}`);
            const body = encodeURIComponent(appointmentMessage);
            window.location.href = `mailto:roy_dante@hotmail.com?subject=${subject}&body=${body}`;
            return;
        }

        window.open(`https://wa.me/51995116050?text=${encodeURIComponent(appointmentMessage)}`, "_blank", "noopener,noreferrer");
    });
}
