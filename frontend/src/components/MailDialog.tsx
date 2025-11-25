import { DeleteOutline, DeleteOutlineOutlined, Height } from "@mui/icons-material";
import Dialog from "@mui/material/Dialog";
import { Box, Typography, styled, TextField, Button } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import {InputBase} from "@mui/material";
import {useState} from "react"
import { useApi } from "@/hooks/useApi";
import { API_URLS } from "@/APIs/api.urls";

const dialogStyle = {
  height: "90%",
  width: "80%",
  maxWidth: "100%",
  maxHeight: "100%",
  boxShadow: "none",
  borderRadius: "10px 10px 0 0",
};

const Header = styled(Box)({
    display:"flex",
    alignItems:"center",
    justifyContent:"space-between",
    padding:"10px 15px",
    backgound:"#f2f6fc",
    "&>p":{
        fontSize:14,
        fontWeight:500
    }

})

const RecipientsContainer = styled(Box)({
    display: "flex",
    flexDirection: 'column',
    padding: "0 15px",
    "& > div" :{
        fontSize : 14,
        borderBottom: "1px solid #F5F5F5",
        marginTop:10,
    }
})

const DialogFooter = styled(Box)({
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    padding:"10px 15px"
})


const SendButton = styled(Button)({
    background:"#0B57D0",
    color: '#fff',
    fontWeight:500,
    textTransform:"none",
    borderRadius:18,
    width:100

})

type MailDialogProps = {
  openDialog: boolean;
  setOpenDialog: (value: boolean) => void;
};

export interface EmailPayload {
  from: string,
  to: string;
  subject: string;
  body: string;
  date: Date;
  image: string;
  starred: boolean;
  type: string;
  name: string;

}


const MailDialog = (props:MailDialogProps) => {

    const [to, setTo] = useState<string>("");
    const [subject, setSubject] = useState<string>("");
    const [body, setBody] = useState<string>("");
    const  [replyTo, setReplyTo] = useState<string>("");
    
    const saveDraftService = useApi(API_URLS.saveDraftEmails);

    const sentEmailService = useApi(API_URLS.saveSentEmail);

    const closeMailDialog = async (e?: React.MouseEvent<SVGSVGElement, MouseEvent>)=>{

         const emailPayload: EmailPayload = {
                  
                  from: "axelteam77@gmail.com",
                  to,
                  subject,
                  body,
                  date : new Date(),
                  image:'',
                  starred: false,
                  type : 'drafts',
                  name: 'Pratik Patil',
                  
                }
              
              
              await saveDraftService.call(emailPayload) 

              if(!saveDraftService.error){

                props.setOpenDialog(false);
                setTo("")
                setSubject("")
                setBody("")
                setReplyTo("");
                
               
              }
              else{
                console.log(saveDraftService.error);
              }
       
    }

    const sendMail = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>)=>{
     
      if(!to.trim().endsWith("@gmail.com")){

        alert(`The address ${to} in the "To" field was not recognised. Please make sure that all addresses are properly formed`)
        return;
      }

      if(subject === ""){
        alert(
           `Send this message without a subject or text in the body?`
        )
        
      }


        try{
                console.log("see here")
            const res = await fetch("http://localhost:5000/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ to, subject, body, replyTo })
            });

            

            const data = await res.json();
      
            
            if(res.ok){
              
              alert("Email sent successfully"); 
              setReplyTo("axelteam77@gmailcom");
              
                const emailPayload: EmailPayload = {
                  
                  from: "axelteam77@gmail.com",
                  to,
                  subject,
                  body,
                  date : new Date(),
                  image:'',
                  starred: false,
                  type : 'sent',
                  name: 'Pratik Patil',
                  
                }
              
              
              await sentEmailService.call(emailPayload) 

              if(!sentEmailService.error){

                props.setOpenDialog(false);
                setTo("")
                setSubject("")
                setBody("")
                setReplyTo("");
                
               
              }
              else{
                // handling from database api error
              }
          
            }
            else{
              alert("Failed to send email : " + data.error )
              
            }

            props.setOpenDialog(false);

            

        }
        catch(err){
          console.error(err);
          alert("Error while sending email");
        }
        
    }

    const deleteMail= (e:React.MouseEvent<SVGSVGElement, MouseEvent>)=>{
        props.setOpenDialog(false);
    }

    const recipientValue = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setTo(e.target.value);
        
    }

    const subjectValue = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setSubject(e.target.value)
    }

    const bodyValue = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
      setBody(e.target.value)

    }
  return (
    <>
      <Dialog
        open={props.openDialog}
        onClose={()=>{closeMailDialog()}}
        slotProps={{
          paper: {
              sx: {
      ...dialogStyle,

    }
          },
        }}
      >

        <Header>
                <Typography  >
                    New Message
                </Typography>
                <CloseIcon fontSize="small" 
                onClick ={ (e)=> closeMailDialog(e) }
                sx ={{
                    cursor:"pointer"
                }}
                ></CloseIcon>
        </Header>

        <RecipientsContainer>
            <InputBase placeholder = "Recipients" onChange={(e)=>recipientValue(e)}/>
            <InputBase placeholder = "Subject"
            onChange={(e)=>subjectValue(e)}
            />
        </RecipientsContainer>

        <TextField multiline rows={15}  sx={{
        
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        border: "none",           
      },
      
    }
  }}
        onChange={(e)=>bodyValue(e)}
        />

        <DialogFooter>
             <SendButton onClick = {(e)=>{
                sendMail(e)
             }}>Send</SendButton> 

             <DeleteOutline sx={{
                cursor:"pointer"

             }} onClick = {
                (e)=>{
                    deleteMail(e)
                }
              
             }
             />  
        </DialogFooter>

        
      </Dialog>
    </>
  );
};

export default MailDialog;
