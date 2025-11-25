import Header from "@/components/Header"
import SideBar from "@/components/SideBar"
import {useState} from "react"
import Emails from "@/components/Emails"
import { Outlet } from "react-router-dom"
import SuspenseLoader from "@/common/SuspenseLoader"
import { Suspense } from "react"
import { Box } from "@mui/material"

const Main = ()=>{
    const [openLBar, setOpenLBar] =  useState(false);

    return (

        <>
            
            <Header openLBar={openLBar}  setOpenLBar={setOpenLBar} />
            <Box>
            <SideBar openLBar={openLBar} />
            <Suspense fallback={<SuspenseLoader/>}>
               <Outlet context={{ openLBar}}/>
            </Suspense>

            </Box>
    


        </>
        
    )
}

export default Main
