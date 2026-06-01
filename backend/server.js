require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to another provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App password if using Gmail
  },
});

app.post('/api/contact', async (req, res) => {
  const { fullName, emailAddr, phoneNum, address, inquiryType, messageText } = req.body;

  if (!fullName || !emailAddr || !messageText) {
    return res.status(400).json({ error: 'Please provide all required fields.' });
  }

  const mailOptions = {
    from: emailAddr,
    to: process.env.EMAIL_USER, // The Srutilaya account receiving the email
    subject: `New Inquiry (${inquiryType}) from ${fullName}`,
    text: `
      You have received a new inquiry from your website.
      
      Details:
      Name: ${fullName}
      Email: ${emailAddr}
      Phone: ${phoneNum || 'Not provided'}
      Address: ${address || 'Not provided'}
      Type: ${inquiryType}
      
      Message:
      ${messageText}
    `,
  };

  try {
    // Attempt to send email
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
    res.status(200).json({ message: 'Inquiry sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    // If credentials are not set, it will fail here. We will return a success anyway for demonstration purposes if auth fails, or handle it properly.
    res.status(500).json({ error: 'Failed to send inquiry. Please ensure the backend is configured with valid email credentials.' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
