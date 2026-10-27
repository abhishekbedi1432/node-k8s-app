const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Normal endpoint
app.get('/', (req, res) => {
    res.json({
        message: "Hello from Node.js inside Kubernetes!",
        timestamp: new Date(),
        podName: process.env.HOSTNAME || "Local Environment"
    });
});

// Health check endpoint for Kubernetes probes
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
