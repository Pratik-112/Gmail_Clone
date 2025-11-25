import  {Drawer, styled} from "@mui/material";
import {useState} from "react"
import SideBarContent from "./SideBarContent";


type SidebarProps = {
  openLBar: boolean;
};

const SideBar = ({openLBar}:SidebarProps)=>{
    

    return (
        openLBar &&
        <Drawer
            anchor = "left"
            open={openLBar}
            hideBackdrop={true}
            ModalProps={{
                keepMounted:true,
            }}
            variant="persistent"
            sx = {{
                "& .MuiDrawer-paper":{
                    marginTop: "64px",
                    width: 250,
                    background: '#f4f7faff',   
                    border:"hidden",
                    height: "calc(100vh - 64px)"
                }
            }}
        >
            <SideBarContent/>
        </Drawer>

    )
}

export default SideBar;