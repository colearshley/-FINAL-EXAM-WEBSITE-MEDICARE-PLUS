
// =====================================
// MEDICARE PLUS - MAIN JAVASCRIPT
// =====================================

// Automatically display the current year in the footer
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// =========================================
// APPOINTMENT FORM FUNCTIONALITY
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const appointmentForm = document.getElementById("appointmentForm");

    // Only run this functionality on the appointments page
    if (!appointmentForm) {
        return;
    }

    const appointmentDate = document.getElementById("appointmentDate");
    const appointmentMessage = document.getElementById("appointmentMessage");

    // Prevent users from selecting a date in the past
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    appointmentDate.min = localToday;

    appointmentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check that all required fields are valid
        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            return;
        }

        const patientName = document.getElementById("patientName").value.trim();
        const selectedService = document.getElementById("medicalService").value;
        const selectedDate = appointmentDate.value;
        const selectedTime = document.getElementById("appointmentTime").value;

        // Extra date validation
        if (selectedDate < localToday) {
            appointmentMessage.className = "appointment-message error";
            appointmentMessage.textContent =
                "Please select today or a future appointment date.";
            return;
        }

        //  Display a demonstration confirmation
        appointmentMessage.className = "appointment-message success" ;

        appointmentMessage.textContent =
            "Thank you, " + patientName +
            ". Your demonstration appointment request for " +
            selectedService + " on " + selectedDate +
            " at " + selectedTime +
            " has been recorded on this page. This is not a real booking and has not been sent to the hospital.";

        // Clear the form after submission
        appointmentForm.reset();

        // Keep the date restriction after resetting
        appointmentDate.min = localToday;

        // Bring the confirmation message into view
        appointmentMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

});

// =========================================
// PATIENT PORTAL DEMONSTRATION
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("patientLoginForm");

    // Run only on the patient portal page
    if (!loginForm) {
        return;
    }

    const loginArea = document.getElementById("portalLogin");
    const dashboard = document.getElementById("patientDashboard");
    const loginMessage = document.getElementById("portalLoginMessage");

    const passwordInput = document.getElementById("portalPassword");
    const passwordToggle = document.getElementById("togglePortalPassword");

    const logoutButton = document.getElementById("portalLogout");

    // Demonstration credentials only
    const demoEmail = "patient@demo.com";
    const demoPassword = "123456";

    // Show or hide password
    passwordToggle.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            passwordToggle.innerHTML = '<i class="bi bi-eye-slash"></i>';
            passwordToggle.setAttribute("aria-label", "Hide password");
        } else {
            passwordInput.type = "password";
            passwordToggle.innerHTML = '<i class="bi bi-eye"></i>';
            passwordToggle.setAttribute("aria-label", "Show password");
        }

    });

    // Demonstration login
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const enteredEmail = document.getElementById("portalEmail").value.trim();
        const enteredPassword = passwordInput.value;

        if (enteredEmail === demoEmail && enteredPassword === demoPassword) {

            loginMessage.style.display = "none";

            loginArea.style.display = "none";
            dashboard.classList.add("dashboard-visible");

            window.scrollTo({
                top: dashboard.offsetTop - 100,
                behavior: "smooth"
            });

        } else {

            loginMessage.className = "portal-login-message error";
            loginMessage.textContent =
                "Invalid demonstration login details. Please use the sample credentials shown below.";

        }

    });

    // Logout
    logoutButton.addEventListener("click", function () {

        dashboard.classList.remove("dashboard-visible");
        loginArea.style.display = "grid";

        loginForm.reset();

        loginMessage.style.display = "none";

        window.scrollTo({
            top: loginArea.offsetTop - 100,
            behavior: "smooth"
        });

    });

});

// =========================================
// HEALTH NEWS NEWSLETTER DEMONSTRATION
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const newsletterForm = document.getElementById("newsletterForm");

    // Run only on the health news page
    if (!newsletterForm) {
        return;
    }

    const newsletterEmail = document.getElementById("newsletterEmail");
    const newsletterMessage = document.getElementById("newsletterMessage");

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!newsletterForm.checkValidity()) {
            newsletterForm.reportValidity();
            return;
        }

        // Demonstration confirmation only
        newsletterMessage.style.display = "block";
        newsletterMessage.textContent =
            "Thank you! Your demonstration subscription has been received. No email has been stored or sent.";

        newsletterForm.reset();

    });

});

// =========================================
// CONTACT FORM DEMONSTRATION
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    // Run only on the contact page
    if (!contactForm) {
        return;
    }

    const contactFormMessage = document.getElementById("contactFormMessage");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Validate required fields
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const visitorName = document.getElementById("contactName").value.trim();

        // Display demonstration confirmation
        contactFormMessage.className = "contact-form-message success";

        contactFormMessage.textContent =
            "Thank you, " + visitorName +
            "! Your demonstration message has been received on this page. " +
            "It has not been sent to MediCare Plus.";

        // Clear form fields
        contactForm.reset();

        // Show the confirmation
        contactFormMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});
