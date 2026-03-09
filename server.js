
// express module ko import kar rahe hain (web server banane ke liye)
const express = require('express');

// express ka application object create kar rahe hain
const app = express();

// nodemailer module import kar rahe hain (email bhejne ke liye)
const nodemailer = require('nodemailer');

// path module import kar rahe hain (file aur folder ke path handle karne ke liye)
const path = require('path');


// middleware: HTML form se aane wale data ko read karne ke liye
// jaise form submit hone par data req.body me mile
app.use(express.urlencoded({ extended: true }));    


// public folder ko static bana rahe hain
// matlab is folder ke CSS, JS, images direct browser se access ho sakte hain
app.use(express.static(path.join(__dirname, 'public')));


// JSON format me aane wale request data ko read karne ke liye middleware
app.use(express.json());


// EJS template engine set kar rahe hain
// taaki server se dynamic HTML page render ho sake
app.set('view engine', 'ejs');


// nodemailer transporter create kar rahe hain
// ye SMTP server configuration hota hai jo email bhejne ke liye use hota hai
transporter = nodemailer.createTransport({

    // Gmail ka SMTP server
    host: 'smtp.gmail.com',

    // Gmail SMTP port (TLS ke liye commonly 587 use hota hai)
    port: 587,

    // secure false matlab TLS connection use karega
    secure: false,

    // Gmail authentication details
    auth: {
        user: 'deepakyaduvanshi1256@gmail.com', // jis Gmail se email bhejna hai
        pass: 'hkvsxdosemfhbsju' // Gmail ka App Password
    }
});


// POST route: jab user form submit karega /send-email route par
app.post('/send-email', async(req, res) => {

    // req.body se form ke fields nikal rahe hain
    const { to, subject, text } = req.body

    try{

        // nodemailer ka sendMail function email bhejne ke liye use hota hai
        const info = await transporter.sendMail({

            // email bhejne wale ka naam aur email
            from: '"Deepak Yadav" <deepakyaduvanshi1255@gmail.com>',

            // jis email par bhejna hai
            to: to,

            // email ka subject
            subject: subject,

            // email ka message content
            text: text,

            // email ke saath attachment bhejne ke liye
            attachments: [
                {

                    // attachment ka naam jo receiver ko dikhega
                    filename: 'resume (1).pdf',

                    // server ke files folder se pdf file ka path
                    path: path.join(__dirname, 'files', 'resume (1).pdf'),
            
                }
            ]
        });

        // agar email successfully send ho gaya to success response bhejna
        res.status(200).json({ message: 'Email sent successfully', info: info });

    } catch (error) {

        // agar email send karte waqt error aaye to console me print karna
        console.error('Error sending email:', error);

        // client ko error response bhejna
        res.status(500).json({ message: 'Failed to send email' });
    }
});


// GET route: jab user browser me localhost:3000 open karega
app.get('/', (req,res) =>{

    // views folder ki mailpage.ejs file render hogi
    res.render('mailpage');  
})


// server ko port 3000 par start kar rahe hain
app.listen(3000,() =>{

    // console me message show karega ki server run ho raha hai
    console.log('server is running on port' , `http://localhost:${3000}`);
})