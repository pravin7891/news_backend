const nodemailer = require('nodemailer');
const ejs = require('ejs');

exports.sendEmail = async (to, subject, templateString, data, attachments=[]) => {
    let config = {
        pool: true,
        host: process.env.SMTP_EMAIL_HOST,
        port: process.env.SMTP_EMAIL_PORT,
        secure: false, // upgrade later with STARTTLS
        auth: {
            user: process.env.SMTP_EMAIL_USER,
            pass: process.env.SMTP_EMAIL_PASSWORD
         }
      }
      let transporter = nodemailer.createTransport(config);
      const body = ejs.render(templateString, data);
      let message = {
        from: 'pravin7891@gmail.com',
        to,
        subject,
        html: body,
        attachments
    };
    // {     filename: 'receipt_test.pdf',     path: 'receipt_test.pdf',    cid: 'uniqreceipt_test.pdf'  }
    transporter.sendMail(message).then((info) => {
       console.log('Email info', info);
    }).catch((err) => {
        console.log('Email err', err);
    }
    );
}