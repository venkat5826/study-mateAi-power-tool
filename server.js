const express = require('express');
const path = require('path');

// Initialize the app
const app = express();
const PORT = 3000;

// Middleware to handle URL-encoded data (form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Route to handle form submission
app.post('/submit-form', (req, res) => {
    const { name, email, message } = req.body;

    console.log('--- New Form Submission ---');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Message: ${message}`);

    // Send a simple response back to the user
    res.send('<h1>Thank you for your message!</h1><p>We will get back to you soon.</p><a href="/">Go Back</a>');
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
