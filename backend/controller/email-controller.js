import { response } from "express";
import Email from "../model/email.js"
import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();




const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_EMAIL = process.env.FROM_EMAIL;

if (!RESEND_API_KEY) throw new Error("RESEND_API_KEY not set");
if (!FROM_EMAIL) throw new Error("FROM_EMAIL not set");

const resend = new Resend(RESEND_API_KEY);


export const sendEmail = async (req, res) => {
  try {
    const { to, subject, body, replyTo } = req.body;


    const email = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html: body,
      headers: replyTo ? { "Reply-To": replyTo } : undefined,
    });

    return res.status(200).json({ message: "Email sent", id: email.id });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Right now! Gmail is not working" });
  }
};



export const saveSentEmails = (req, res)=>{

    try{
        const email = new Email(req.body);
        email.save()
        console.log("-----------")
        console.log(email)
        res.status(200).json("Email saved successfully");
        
    }
    catch(error){
        res.status(500).json(error.message);
    }

}

export const getEmails = async (req,res)=>{
    
    try{
        let emails;
        if(req.params.type ==="bin"){   // for bin only
            console.log("only bin for me")
            emails = await Email.find({bin:true})
        }
        else if(req.params.type === 'allmail'){
            emails = await Email.find({
                bin:false
            })
        }
        else if(req.params.type ==="starred"){
            emails = await Email.find({
                starred:true, bin:false
            })  
        }
        else{
            console.log("No bin for me")
             emails = await Email.find({
                type: req.params.type
            })
        }
       
        console.log(emails);

        res.status(200).json(emails)
        return;
    }
    catch(error){
        console.log(error);
        res.status(500).json(error.message);
    }
}


export  async function moveEmailsToBin(req,res){
    try{

        await Email.updateMany({_id:{
            $in : req?.body}},
            {$set : {bin:true, starred: false, type:""}},

        )
        return res.status(200).json({
            message:"email deleted successfully"
        })
    }
    catch(error){
        console.log(error);
        res.status(500).json(error.message);
    }
}

export const toggleStarredEmails = async(req, res)=>{
    try{
        await Email.updateOne({_id:req.body.id}, {$set:{starred: req.body.value}})

        return res.status(200).json("Email is starred mark")
    }
    catch(error){
        console.log(error);
        res.status(500).json(error.message);
    }
}

export const deleteEmails = async(req, res) =>{
    try{
        console.log("here pppp")
        await Email.deleteMany({
            _id:{$in: req.body}
        })

        return res.status(200).json("Emails are deleted successfully");
    }
    catch(error){
          console.log(error);
        res.status(500).json(error.message);
    }
}