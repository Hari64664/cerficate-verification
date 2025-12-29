
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// TEMP CERTIFICATE DATA (FOR TESTING)
const certificates = [
    { certId: "CERT123" },
    { certId: "CERT456" }
];

// VERIFY API
app.post("/verify", (req, res) => {
    const { certId } = req.body;

    const found = certificates.find(c => c.certId === certId);

    if (found) {
        res.json({ status: "valid" });
    } else {
        res.json({ status: "invalid" });
    }
});

// START SERVER
app.listen(5000, () => {
    console.log("Server started on port 5000");
});
