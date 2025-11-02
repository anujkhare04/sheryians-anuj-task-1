const nodemailer = require("nodemailer");



const transport = nodemailer.createTransport({
  service:"gmail",
  host: "smtp.gmail.com",
  
  auth: {
    user: process.env.MY_GMAIL,
    pass: process.env.MY_PASSWORD,
  },

});

let sendmail = async (to, text) => {
  let msg = {
    to,
    subject: "Alert",
    text,
    
         
      
  };

  return await transport.sendMail(msg);
};

module.exports=sendmail


