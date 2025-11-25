
import {Box, Typography} from "@mui/material"
import { use } from "react"
import { useRouteError } from "react-router-dom"
 
const ErrorComponent = ()=>{

    const error = useRouteError();
    console.log(error);

    return (
        <Box style = {{marginLeft:250}}>
            <Typography>There was an error while loading this page</Typography>
        </Box>
    )
}

export default ErrorComponent