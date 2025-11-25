import { Divider, Box, Typography, styled } from "@mui/material";

const Component = styled(Box)({
    display:"flex",
    alignItems:"center",
    flexDirection: "column",
    opacity:"0.8",
    width:"100%",

});

const StyledDivider = styled(Divider)({
    width:"100%",
    marginTop:4
})

type NoMailsProps = {
  message: {
    heading: string;
    subHeading: string;
  };
};


const NoMails = ({message}: NoMailsProps)=>{
    return (
        <Component>
            <Typography>
                {message?.heading}
            </Typography>
            <Typography>
                {message?.subHeading}
            </Typography>
            <StyledDivider/>

        </Component>
    )
}

export default NoMails;