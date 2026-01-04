const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname)));

// TEMP DATABASE (Array)
let certificates = [
  {
    certId: "CERT123",
    name: "Hari",
    course: "Web Development",
    degree: "BSc"
  }
];

// ISSUE CERTIFICATE (ADMIN)
app.post("/issue", (req, res) => {
  const cert = req.body;
  certificates.push(cert);
  res.json({ message: "Certificate issued successfully" });
});

// VERIFY CERTIFICATE
app.post("/verify", (req, res) => {
  const { certId } = req.body;

  const found = certificates.find(c => c.certId === certId);

  if (found) {
    res.json({ status: "valid", data: found });
  } else {
    res.json({ status: "invalid" });
  }
});

// START SERVER
app.listen(5000, "0.0.0.0", () => {
  console.log("Server started on http://0.0.0.0:5000");
});
