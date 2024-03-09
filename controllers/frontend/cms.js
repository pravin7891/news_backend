const {sendEmail} = require('../../resources/utils/notifications_helper');
exports.policy = (req, res) => {
    console.log('INSIDE POLICY ROUTE'); res.end()
}
exports.reportView = async (req, res) => {
    try {
        const subject = "Welcome to MR app";
        const templateString = "<b>Welcome, <%=name%></b><p>This is welcome email to you.</p>";
        const data = {name: 'Trups'};
       // const {info, preview} = 
        //sendEmail('pravin720.2@gmail.com', subject, templateString, data);
       // console.log('INSIDE POLICY ROUTE', req.params); res.end()
        return res.status(201).json({
            msg: "Email sent",
            // info: info.messageId,
            // preview
        });
    } catch (error) {
        return res.status(500).json({ msg: error });
    }
}