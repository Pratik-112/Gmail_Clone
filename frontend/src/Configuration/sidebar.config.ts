import InboxIcon from '@mui/icons-material/Inbox';
import StarIcon from '@mui/icons-material/Star';
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import LabelImportantOutlined from "@mui/icons-material/LabelImportantOutlined";
import ScheduleSendOutlinedIcon from '@mui/icons-material/ScheduleSendOutlined';
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';
import UnsubscribeOutlinedIcon from '@mui/icons-material/UnsubscribeOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import AddIcon from '@mui/icons-material/Add';



const Sidebar_Data = [
    {
        name:"inbox",
        title:"Inbox",
        icon:InboxOutlinedIcon
    },
    {
        name:"starred",
        title:"Starred",
        icon:StarBorderIcon,
    },
    {
        name:"snoozed",
        title:"Snoozed",
        icon:AccessTimeOutlined
    },
    {
        name:"sent",
        title:"Sent",
        icon:SendOutlinedIcon,
    },
    {
        name:"drafts",
        title:"Drafts",
        icon:InsertDriveFileOutlinedIcon,
    },
    {
        name:"purchases",
        title:"Purchases",
        icon:ShoppingBagOutlined
    },
    {
        name:"important",
        title:"Important",
        icon:LabelImportantOutlined
    },
    {
        name:"scheduled",
        title:"Scheduled",
        icon: ScheduleSendOutlinedIcon
    },
    {
        name:"allmail",
        title:"All Mail",
        icon:MailOutlineIcon,
    },
    {
        name:"spam",
        title:"Spam",
        icon:ReportGmailerrorredOutlinedIcon
    },
    {
        name:"bin",
        title:"Bin",
        icon:DeleteOutlineIcon,
    },
    {
        name:"managesubscriptions",
        title:"Manage subscriptions",
        icon:UnsubscribeOutlinedIcon,
    },
    {
        name:"managelabels",
        title:"Manage labels",
        icon:SettingsOutlinedIcon,
    },
    {
        name:"createnewlabel",
        title:"Create new label",
        icon : AddIcon 
    }
    

    
    
 
    
    
];

export default Sidebar_Data;