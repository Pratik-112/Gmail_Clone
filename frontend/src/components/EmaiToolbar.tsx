import { Box, IconButton, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import { DeleteOutline, RefreshOutlined, MoreVert, ChevronLeft, ChevronRight, KeyboardOutlined, ArrowDropDown } from "@mui/icons-material";

const EmailToolbar = () => {
  return (
    <Box   
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      padding="10px 16px"
      borderBottom="1px solid #ddd"
    >

      <Box display="flex" alignItems="center" gap={1}>
        <Checkbox size="small" />
        <IconButton>
          <DeleteOutline />
        </IconButton>
        <IconButton>
          <RefreshOutlined />
        </IconButton>
        <IconButton>
          <MoreVert />
        </IconButton>
      </Box>


      <Box display="flex" alignItems="center" gap={1}>
        <Typography variant="body2">1-50 of 303</Typography>
        <IconButton>
          <ChevronLeft />
        </IconButton>
        <IconButton>
          <ChevronRight />
        </IconButton>
        <IconButton>
          <KeyboardOutlined />
        </IconButton>
        <IconButton>
          <ArrowDropDown />
        </IconButton>
      </Box>
    </Box>
  );
};

export default EmailToolbar;
