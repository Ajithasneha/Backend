const express=require("express");
const cors=require("cors");
const app=express();
const nodemailer=require("nodemailer");
app.use(express.json());
app.use(cors());
const transporter= nodemailer.createTransport({
    service:"gmail",
    auth:{
      user:"ajithachitravel@gmail.com",
      pass:"knrv orfx vnkq nnoz",
    }
   })
app.post("/cont", (req,res)=>{
    const{EmailAddress,Phone,Subject,Message}=req.body; 
     console.log(req.body);
     const mailOptions={
      from:"ajithachitravel@gmail.com",
      to:"ajithachitravel@gmail.com",
      subject:Subject,
      text:`
      ${EmailAddress}
      ${Phone}
      ${Message}`
     }
      transporter.sendMail(mailOptions);
   })
 app.listen(5550,() => {
  console.log("Please wait bro");
}); 