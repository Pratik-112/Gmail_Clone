import { Typography, Box, styled } from "@mui/material"
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import Checkbox from "@mui/material/Checkbox";
import { useNavigate } from "react-router-dom";
import { routes } from "@/routes/routes";
import { useApi } from "@/hooks/useApi";
import { API_URLS } from "@/APIs/api.urls";
import { DeleteOutline, MoreVert } from "@mui/icons-material";
import DownloadForOfflineOutlinedIcon from '@mui/icons-material/DownloadForOfflineOutlined';
import DraftsOutlinedIcon from '@mui/icons-material/DraftsOutlined';
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";

type EmailType = {
  _id: string;
  to: string;
  from: string;
  subject: string;
  body: string;
  date: string;
  starred: boolean;
  bin: boolean;
  type: string;
  image:string;
  name:string;
};


  const iconStyle = {
    
    cursor: "pointer",
    transition: "all 0.2s ease", 
    "&:hover": {
      color: "#0B57D0", 
      transform: "scale(1.2)", 
    }
  };

const Wrapper = styled(Box)({
    padding:"0 0 0 10px",
    background:"#e3e7efff",
    cursor:"pointer",
    display:"flex",
    alignItems:"center",
       transition: "all 0.2s ease",   
           borderTop: "1px solid #b9b5b5ff",   
    borderBottom: "1px solid #b9b5b5ff",
    "&:hover": {                   
        
        transform: "scale(1.02)",  
        boxShadow: "0 2px 8px rgba(87, 86, 84, 1)",  
        zIndex: 1,
         "& .hover-icons": {
      display: "flex", 
    },

    },
    "& > div" :{
        display : "flex",
        width : "100%",
        "& > p":{
            fontSize : 14,


        }

    }
})

const Indicator = styled(Typography)({
    fontSize:'12px !important',
    background:"#ddd",
  color:"#222",
  padding:"0 4px",
  borderRadius: 4,
  marginRight:6,


})

type EmailProps = {
  email: EmailType,
  selectedEmails: string[];
  setRefreshScreen:  React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedEmails: React.Dispatch<React.SetStateAction<string[]>>;
  
};

const Date = styled(Typography)({
    marginLeft:"auto",
    marginRight:20,
    fontSize: 13,
    color:"#5F6368"

})

const Email = ({email, selectedEmails, setRefreshScreen, setSelectedEmails}:EmailProps)=>{

  const navigate = useNavigate();

  const toggleStarredService = useApi(API_URLS.toggleStarredEmail);


  const toggleStarredMails = ()=>{
      toggleStarredService.call({id : email._id, value:!email.starred})

      setRefreshScreen((prev) => !prev);
  }

  const onValueChange = ()=>{
    if(selectedEmails.includes(email._id)){
      setSelectedEmails((prev) => prev.filter( (id) => id !== email._id))

    }
    else{
      setSelectedEmails( (prev) => [...prev, email._id])
    }
  }

    return(
       <Wrapper>
         <Checkbox size="small" checked={
            selectedEmails.includes(email._id)
         }
         onChange={()=>onValueChange()}
         />

          {

          email.starred ? <StarIcon  fontSize="small" style={{marginRight:10, color:"#e0ad04ff"}} onClick={()=> toggleStarredMails()} /> : 
          <StarBorderIcon fontSize="small" style={{marginRight:10}}
          onClick = {()=>{
            toggleStarredMails()
          
          }}
          />
        }


        <Box onClick={()=>navigate(routes.view.path, {state: {email:email}})}
          sx={{ position: "relative" }} 
          >

         <Typography noWrap
          sx={{
            width: 200,
            maxWidth: 200, 
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
         
         >
          
          {email.name}




         </Typography>
         <Indicator> Inbox</Indicator>
         <Typography
         noWrap
          sx={{
            maxWidth: 445, 
            maxHeight: 20, 
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
         >
          
          {email.subject} {email.body && '-'} {email.body}</Typography>


          <Box
                    
          className="hover-icons"
          sx={{
            display: "none",
            gap: 2,
            alignItems: "center",
            position: "absolute", 
            top: "50%",
            transform: "translateY(-50%)",
            right: 120,
          }}
          
          
          
          >
    
    <DownloadForOfflineOutlinedIcon  fontSize="small" sx={{
      color:"#3b3c3ac1",
      ...iconStyle
    }} />
    <DeleteOutline sx={{
      color:"#3b3c3ac1",
      ...iconStyle
    }} fontSize="small" />
   <DraftsOutlinedIcon sx={{
      color:"#3b3c3ac1",
      ...iconStyle
    }}  fontSize="small" />
    <AccessTimeOutlined sx={{
      color:"#3b3c3ac1",
      ...iconStyle
    }} fontSize="small" /> 
  </Box>
         



        <Date >

            {(new window.Date(email.date)).getDate()}
            &nbsp;
            
            {(new window.Date(email.date)).toLocaleString('default', {month:"long"})}
        </Date>
        </Box>

       </Wrapper>
    )
}

export default Email;