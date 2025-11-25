import { lazy } from "react"

const Main = lazy(()=>{
   return import("@/pages/Main")
});
const Emails = lazy(()=>{
    return import("@/components/Emails")
});
const ViewEmail = lazy(()=>{
    return import("@/components/ViewEmail")
});

const routes = {
    main:{
        path:"/",
        element: Main
    },
    emails:{
        path:"/emails",
        element: Emails
    },
    invalid:{
        path:"/*",
        element: Emails
    },
    view:{
        path:"/view",
        element: ViewEmail
    }
    
}

export {routes}