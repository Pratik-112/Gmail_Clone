import {AppBar, Box, Toolbar, Typography, styled} from "@mui/material"
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import { InputBase } from "@mui/material";
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AppsRoundedIcon from '@mui/icons-material/AppsRounded';
import {useState} from "react"
import { createContext } from "react";

type SidebarProps = {
  openLBar: boolean;
  setOpenLBar: (value: boolean) => void;
};

const CustomAppBar = styled(AppBar)({
    background:  '#f4f7faff',  
    boxShadow:"none",
    "& .MuiToolbar-root": {
    paddingLeft: "5px !important",
    paddingRight: "5px !important",
  },
})

const SearchBar = styled(Box)(
    {
        background:"#e3e7efff",
        borderRadius: "1000px",
        display: "flex",
        alignItems: "center",
        justifyContent:"space-between",
        marginLeft:"80px",
        minWidth:690,
        maxWidth:720,
        height:48,
        padding: "0px 10px 0px 10px",   
        "& .MuiInputBase-root" :{
            width:"100%"
        }
    }
)

const RightWrapper = styled(Box)({
    width: "100%",
    display:"flex",
    justifyContent:"end",
    gap:"5px"
    
})


const Header = (props: SidebarProps)=>{ 
    const {openLBar, setOpenLBar} = props;
    return (
        <CustomAppBar position="sticky">
            <Toolbar>
              <Box  sx={{ color: '#3E4247',
    borderRadius: "50%",            
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
     width: 60,
    height: 40,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
     }}>
                  <MenuIcon sx ={{width:60}}

                onClick={()=>{
                    openLBar?setOpenLBar(false):setOpenLBar(true)
                    console.log(openLBar)
                }}
                />
              </Box>
                

                <img src = "/Gmail_logo.png" alt = "Gmail logo" style = {{ width:33, marginLeft:3, cursor: "pointer",}}

                />


                <Typography  sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "22px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",
        marginLeft:"10px",
        cursor: "pointer",
      }}>
                    Gmail
                </Typography>

                <SearchBar>
                  <Box
                      sx={{ color: '#3E4247',
    borderRadius: "50%",             
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"50px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}

                  >
                           <SearchIcon sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",
        marginLeft:"5px",

      }}/>
                  </Box>
                     
                        <InputBase sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "22px",
        letterSpacing: "0.0px",
        lineHeight: "28px",
        color: "#151414ff",
        marginLeft:"9px"
        
      }} />


        <Box
          sx={{ color: '#3E4247',
    borderRadius: "50%",             
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"50px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
        >
                        <TuneIcon sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",
        marginLeft:"10px",
        marginRight:"10px",
      }}/>

        </Box>


                </SearchBar>

            <RightWrapper>

              <Box 
              sx={{ color: '#3E4247',
    borderRadius: "50%",             
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"40px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
              
              >

                   <HelpOutlineOutlinedIcon sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",

      }}  />
              </Box>
               
          
          <Box  sx={{ color: '#3E4247',
    borderRadius: "50%",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"40px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
     >
      <SettingsOutlinedIcon sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",

      }} />

          </Box>
                <Box
                    sx={{ color: '#3E4247',
    borderRadius: "50%",             
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"40px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
                >
                    <img src = "/icons8-gemini-ai (1).svg" height="25px" />
                </Box>
            
        <Box
          sx={{ color: '#3E4247',
    borderRadius: "50%",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"40px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
        
        >
               <AppsRoundedIcon sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",
        
      }} />
        </Box>
            
        <Box
             sx={{ color: '#3E4247',
    borderRadius: "50%",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#d6d8deff",    
    },
    width:"40px",
    height:"40px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center", 
    
    
     }}
        >   
            <AccountCircleOutlinedIcon
        sx={{
        fontFamily: "Roboto Flex, Roboto, sans-serif",
        fontWeight: 500,
        fontSize: "25px",
        letterSpacing: "0.15px",
        lineHeight: "28px",
        color: "#3E4247",
        
      }} />
        </Box>
        
        
            </RightWrapper>
            </Toolbar>
        </CustomAppBar>
    )
}


export default Header;