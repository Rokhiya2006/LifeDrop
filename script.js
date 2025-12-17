document.addEventListener("DOMContentLoaded", () => {

    const donateForm = document.querySelector("#donate form");
    const requestForm = document.querySelector("#request form");

    const donationPopup = document.getElementById("donationPopup");
    const requestPopup = document.getElementById("requestPopup");

    // ===== DONATE BLOOD =====
    donateForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = donateForm.querySelectorAll("input, select");
        for (let input of inputs) {
            if (!input.value.trim()) {
                alert("⚠ Please fill all fields.");
                return;
            }
        }

        const age = donateForm.querySelector('input[type="number"]').value;
        if (age < 18 || age > 65) {
            alert("❌ Age must be between 18 and 65.");
            return;
        }

        donationPopup.classList.add("show");
        donateForm.reset();
    });

    // ===== EMERGENCY REQUEST =====
    requestForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = requestForm.querySelectorAll("input, select");
        for (let input of inputs) {
            if (!input.value.trim()) {
                alert("⚠ Please fill all fields.");
                return;
            }
        }

        requestPopup.classList.add("show");
        requestForm.reset();
    });

});

// ===== CLOSE POPUPS =====
function closeDonationPopup() {
    document.getElementById("donationPopup").classList.remove("show");
}

function closeRequestPopup() {
    document.getElementById("requestPopup").classList.remove("show");
}
