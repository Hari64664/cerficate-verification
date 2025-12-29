
// ================= VERIFY CERTIFICATE =================
async function verifyCertificate() {
    const certId = document.getElementById("certId").value;
    const result = document.getElementById("result");
    const qrDiv = document.getElementById("qr");

    try {
        const response = await fetch("http://localhost:5000/verify", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ certId })
        });

        const data = await response.json();

        if (data.status === "valid") {
            result.innerHTML = "✅ Certificate is ORIGINAL";

            qrDiv.innerHTML = "";
            new QRCode(qrDiv, {
                text: certId,
                width: 150,
                height: 150
            });
        } else {
            result.innerHTML = "❌ Certificate is FAKE";
            qrDiv.innerHTML = "";
        }
    } catch (error) {
        result.innerHTML = "❌ Server error";
    }
}

// ================= GENERATE CERTIFICATE =================
function generateCertificate() {
    const certId = document.getElementById("certId").value;
    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const degree = document.getElementById("degree").value;

    if (!certId || !name || !course || !degree) {
        alert("Please fill all fields");
        return;
    }

    alert(
        "Certificate Generated Successfully!\n\n" +
        "ID: " + certId + "\n" +
        "Name: " + name
    );
}
