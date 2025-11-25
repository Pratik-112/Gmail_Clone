import { Box, styled, List, ListItem, Badge } from "@mui/material";
import Button from "@mui/material/Button";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import Sidebar_Data from "@/Configuration/sidebar.config";
import MailDialog from "./MailDialog";
import { useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import { routes } from "@/routes/routes";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';


const OuterBox = styled(Box)({

    padding: 8,
  display: "flex",
  flexDirection: "column",
  height: "100vh",    
  overflow: "hidden",

  "& > div >  ul": {
    padding: "10px 0 0 5px",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    "& > a": {
      textDecoration: "none",
      color: "inherit",
    },
  },

  "& > div >ul > a > li > svg": {
    marginRight: 20,
  },

  "& > div > ul .labelsRow": {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "8px 10px",
  fontSize: 14,
  fontWeight: 500,
  
  "& > span" :{
    marginLeft:12
  },
},

"& > div > ul .labelsRow .addIcon": {
  fontSize: 20,
  marginRight: 9,     
   
     color: '#3E4247',
    borderRadius: "50%",             
    
  
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
        
        
        
},


});

const ComposeButton = styled(Button)({
  background: "#c2e7ff",
  color: "#001d35",
  padding: 15,
  borderRadius: 16,
  minWidth: 140  ,
  textTransform: "none",
  boxShadow: "none",
  gap: "15px",
  alignSelf: "flex-start", 
});

const gmailListStyle = (isActive:any) => ({
  borderRadius: "0 16px 16px 0",
  cursor: "pointer",
  transition: "0.2s",

  
  "&:hover": !isActive
    ? {
        backgroundColor: "#e8ebebff",
      }
    : {},

  
  backgroundColor: isActive ? "#cedffaff" : "transparent",
  fontWeight: isActive ? 1000 : 500,

 color: isActive ? "#010119ff" : "inherit",
});

const SideBarContent = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const { type } = useParams();

  return (
    <OuterBox>
      <ComposeButton
        variant="contained"
        onClick={() => {
          openDialog ? setOpenDialog(false) : setOpenDialog(true);
        }}
       
      >
        <CreateOutlinedIcon />
        Compose
      </ComposeButton>
    <Box
         sx={{
          flex: 1,
          overflowY: "auto",
          mt: 1,
          pr: 1,
        }}
    >
      <List>
        {Sidebar_Data.slice(0, 6).map((item) => {
            const isActive = type === item.name.toLowerCase(); 
          return (
            <NavLink to={`${routes.emails.path}/${item.name}`} key={item.name}>
              <ListItem
                sx={gmailListStyle(isActive)}
              >
                <item.icon fontSize="small" 
                style={{
                    color: isActive ? "#111112ff" : "inherit",
                  }}
                />
                {item.title}
              </ListItem>
            </NavLink>
          );
        })}


        <ListItem
          onClick={() => setShowMore(!showMore)}
            sx={{
    ...gmailListStyle(false),
    display: "flex",
    alignItems: "center",
    gap: "20px", 
            }
  }
        >
          {
            showMore?(
                <>
                   <KeyboardArrowUpIcon />  Less 
                </>
            ):
            (
                <>
                 <KeyboardArrowDownIcon/> More 
                </>
            )
          }
        </ListItem>

        {showMore &&
        Sidebar_Data.slice(6).map((item) => {
            const isActive = type === item.name.toLowerCase();
            return (
            <NavLink
                to={`${routes.emails.path}/${item.name}`}
                key={item.name}
            >
                <ListItem
                    sx={gmailListStyle(isActive)}
                >
                    <item.icon fontSize="small" 
                          style={{
                    color: isActive ? "#111112ff" : "inherit",
                  }}
                    />
                    {item.title}
                </ListItem>
            </NavLink>
            );
})}

    <Box className="labelsRow" style={{cursor:"default"}}>
  <span style={{fontWeight:"bold"}}>Labels</span>
  <AddIcon className="addIcon" style={{
    cursor:"pointer", 
     padding: "6px",
  borderRadius: "50%",
  transition: "background-color 0.2s ease"}}/>
</Box>

      </List>
      </Box>




<Box
  sx={{
    px: 2,
    py: 1.5,
    
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontWeight: 600,
    fontSize: 14,
    color: "#000",
    width:"100%",
    backgroundColor: '#f4f7faff', 
    marginRight:7
  }}
>
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      backgroundColor:"white",
      justifyContent:"space-between",
      borderRadius:50,
      height:29,
      width:250,
      marginRight:10,
      cursor:"pointer",
       "&:hover": {
      backgroundColor: "#d5d7daff", 
      "& .circle": {
        backgroundColor: "#d5d7daff",
      },
    },
    }}
  >
    
    <Box
    className="circle"
      sx={{
        width: 12,
        height: 12,
        borderRadius: "50%",
        backgroundColor: "#ffffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border:"2px solid black",
        marginLeft:2,
        
      }}
    >
      <span
        style={{
          color: "#030303ff",
          fontSize: 12,
          fontWeight: "bold",
        }}
      >
        1
      </span>
    </Box>


    <span style={{ fontWeight: 400 }}>Upgrade</span>
    <ArrowForwardIcon sx={{marginLeft:10,}} />
  </Box>


  
</Box>

    
      <MailDialog openDialog={openDialog} setOpenDialog={setOpenDialog} />
    </OuterBox>
    
  );
};

export default SideBarContent;
