import {createTheme} from "@mui/material/styles"

const theme = createTheme({
    typography:{
        fontFamily:[
            "Roboto Flex",
            "Roboto",
            "sans-serif"
        ].join(",")
    }
});

export default theme;