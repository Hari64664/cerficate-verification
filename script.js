
function openAdmin() {
    window.location.href = "admin.html";
}

function openVerify() {
    window.location.href = "verify.html";
}

function generateQR() {
    let name = document.getElementById("studentName").value;
    let course = document.getElementById("courseName").value;
    let certId = document.getElementById("certId").value;

    if (name === "" || course === "" || certId === "") {
        alert("Please fill all fields");
        return;
    }
    generateHash(certId).then(hash => {
    localStorage.setItem("certHash", hash); // Store the hash
    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: "verify.html?certId=" + certId,
        width: 150,
        height: 150
    });
});
}
function verifyCertificate() {
    let enteredId = document.getElementById("verifyCertId").value;

    generateHash(enteredId).then(hash => {
        let storedHash = localStorage.getItem("certHash");

        if (hash === storedHash) {
            document.getElementById("result").innerHTML = "✅ Certificate is GENUINE";
            document.getElementById("result").style.color = "green";
        } else {
            document.getElementById("result").innerHTML = "❌ Certificate is FAKE";
            document.getElementById("result").style.color = "red";
        }
    });
}

async function generateHash(certId) {
    const encoder = new TextEncoder();
    const data = encoder.encode(certId);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}