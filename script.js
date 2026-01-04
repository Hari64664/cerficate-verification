
/* ===============================
   STORAGE FUNCTIONS
================================ */
function getCertificates() {
  return JSON.parse(localStorage.getItem("certificates")) || {};
}

function saveCertificates(data) {
  localStorage.setItem("certificates", JSON.stringify(data));
}

/* ===============================
   GENERATE CERTIFICATE (ADMIN)
================================ */
function generateCertificate() {
  const certId = document.getElementById("certId").value.trim();
  const studentName = document.getElementById("studentName").value.trim();
  const course = document.getElementById("course").value.trim();
  const degree = document.getElementById("degree").value.trim();
  const fileInput = document.getElementById("certificateFile");

  if (!certId || !studentName || !course || !degree || fileInput.files.length === 0) {
    alert("❌ Fill all fields and upload file");
    return;
  }

  const certificates = getCertificates();

  certificates[certId] = {
    studentName,
    course,
    degree,
    fileName: fileInput.files[0].name
  };

  saveCertificates(certificates);

  alert("✅ Certificate Generated Successfully");
}

/* ===============================
   GO TO VERIFY PAGE
================================ */
function goToVerify() {
  window.location.href = "verify.html";
}

/* ===============================
   VERIFY CERTIFICATE
================================ */
function verifyCertificate() {
  const certId = document.getElementById("verifyCertId").value.trim();
  const result = document.getElementById("result");
  const qr = document.getElementById("qrcode");

  result.innerHTML = "";
  qr.innerHTML = "";

  if (!certId) {
    alert("Enter Certificate ID");
    return;
  }

  const certificates = getCertificates();

  if (certificates[certId]) {
    result.innerHTML = "✅ Certificate Verified: ORIGINAL";
    result.style.color = "#10b981"; // Emerald green for dark theme

    new QRCode(qr, {
      text: window.location.origin + "/verify.html?id=" + certId,
      width: 150,
      height: 150,
      colorDark : "#000000",
      colorLight : "#ffffff",
      correctLevel : QRCode.CorrectLevel.H
    });
  } else {
    result.innerHTML = "❌ Verification Failed: FAKE/INVALID";
    result.style.color = "#ef4444"; // Modern red
  }
}
