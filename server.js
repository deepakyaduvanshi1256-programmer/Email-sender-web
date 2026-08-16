const express = require('express');
require('dotenv').config();
const app = express();
const nodemailer = require('nodemailer');
const path = require('path');

// Middleware for handling form and JSON data
app.use(express.urlencoded({ extended: true }));
// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Configure EJS as template engine
app.set('view engine', 'ejs');

// Configure Gmail SMTP for sending emails
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


app.post('/send-email', async (req, res) => {
    const { to, subject, text } = req.body;
           if (!to || !subject || !text) {
        return res.status(400).json({
            message: 'To, subject and message are required'
        });
    }
    try {
        
        const info = await transporter.sendMail({
            from: '"Deepak Yadav" <deepakyaduvanshi1256@gmail.com>',
            to: to,
            subject: subject,
            text: text,

            // Email attachment
            attachments: [
                {
                    filename: 'resume (1).pdf',
                    path: path.join(__dirname, 'files', 'resume (1).pdf')
                }
            ]
        });

        res.status(200).json({
            message: 'Email sent successfully',
            info: info
        });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({
            message: 'Failed to send email'
        });
    }
});

app.get('/', (req, res) => {
    res.render('mailpage');
});
app.listen(3000, () => {
    console.log('Email Sender server running at http://localhost:3000');
});
