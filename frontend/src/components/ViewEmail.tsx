
import { Box, styled, Typography } from "@mui/material";
import { useLocation, useOutletContext } from "react-router-dom";
import { ArrowBack, Delete } from "@mui/icons-material";
import { emptyProfilePic } from "@/Configuration/constant";
import { useApi } from "@/hooks/useApi";
import { API_URLS } from "@/APIs/api.urls";

type OutletContextType = {
    openLBar: boolean;
};

const IconWrapper = styled(Box)({
    padding:15
})

const Subject = styled(Typography)({
    fontSize: 22,
    margin:"10px 0 20px 75px",
    display:"flex"
})

const Indicator = styled(Box)({
    fontSize:12,
    background:"#ddd",
    color:"#222",
    padding:"2px 4px",
    marginLeft:6,
    borderRadius:4,
    alignSelf:"center"

})
 
const Container = styled(Box)({
    marginLeft:15,
    width:"100",
    "& > div":{
        display:"flex",
        "& > p > span":{
            color:"#5E5E5E",
            fontSize: 12,

        }
    }
    
})

const Image = styled("img")({
    borderRadius: "50%",
    width:40,
    height:40,
    margin:"5px 10px 0 10px",
    background: "#cccccc",



})

const Wrapper = styled(Box)({
    display:"flex",
    
    "& > p >span":{
        fontSize:12,
        color:"#5E5E5E"
    }
})

const Date = styled(Box)({
    color:"#5E5E5E",
    margin: "0 50px 0 auto "
})



const ViewEmail = ()=>{
  
      const {openLBar} = useOutletContext<OutletContextType>();

      const moveEmailsToBinService = useApi(API_URLS.moveEmailsToBin)

       const {state} = useLocation();
      const {email} = state;

      const deleteEmail = ()=>{
        moveEmailsToBinService.call([email._id]);
        window.history.back();
      }
  
     
            return(
          <>
            <Box style={{ ...(openLBar ? {marginLeft: 250 } : {width : "100%"}),
            overflowX:"hidden"
        }}>
                <IconWrapper>
                    <ArrowBack onClick={()=>window.history.back()} 
                        color = "action"
                        fontSize="small"
                        sx ={{
                            cursor:"pointer"
                        }}
                        />

                    <Delete fontSize="small" color = "action" style={{marginLeft : 40,
                    cursor: "pointer"
                    }}
                    
                    onClick = {()=>{
                        deleteEmail()
                    }}
                    
                    />

                </IconWrapper>

                <Subject color="action">
                    {email.subject} <Indicator component="span">Inbox</Indicator>
                </Subject>

                  <Box style={{display:"flex"}}>
                    <Image src= {emptyProfilePic} alt="dp"/>
                    <Container >
                        <Box

                        sx={{ display:"flex", justifyContent:"space-between", alignItems:"center", width:"100%" }}
                            
                        >
                            <Box sx={{ display:"flex", alignItems:"center", gap: 1 }}>           
                            <Typography style={{marginTop:10}}>
                                {email.name}
                            <Box component="span" >
                                &nbsp;&#60;{email.to}&#62;
                            </Box>
                            </Typography>
                            <Box/>
                        </Box>
                            <Date sx ={{
                                marginLeft:"180%"
                            }}>
                                {(new window.Date(email.date)).getDate()}&nbsp;
            {(new window.Date(email.date)).toLocaleString('default', {month:"long"})}&nbsp;
            {(new window.Date(email.date)).getFullYear()}
                            </Date>
                          
                        </Box>
                          <Typography style={{marginTop:20}}>
                                {email.body}
                            </Typography>
                    </Container>
                  </Box>
                

              </Box>
          </>
      )
}

export default ViewEmail; 