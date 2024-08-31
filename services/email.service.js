import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, body, attachments=[]) => {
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