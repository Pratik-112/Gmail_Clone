import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { API_URLS } from "@/APIs/api.urls";
import { useApi } from "@/hooks/useApi";
import Email from "./Email";
import NoMails from "@/common/NoMails";
import { EMPTY_TABS, type MailboxType } from "@/Configuration/constant";
import EmailToolbar from "./EmaiToolbar";
import { Box, IconButton, List, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import {
  DeleteOutline,
  RefreshOutlined,
  MoreVert,
  ChevronLeft,
  ChevronRight,
  KeyboardOutlined,
  ArrowDropDown,
} from "@mui/icons-material";


type OutletContextType = {
  openLBar: boolean;
};

type EmailType = {
  _id: string;
  to: string;
  from: string;
  subject: string;
  body: string;
  date: string;
  starred: boolean;
  bin: boolean;
  type: string;
  image: string;
  name: string;
};

const Emails = () => {
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);

  const { openLBar } = useOutletContext<OutletContextType>();

  const { type } = useParams<{ type: MailboxType }>();

  const [refreshScreen, setRefreshScreen] = useState(false);

  useEffect(() => {
    if (type) {
      getEmailService.call({}, type);
    }
  }, [type, refreshScreen]);

 

  const getEmailService = useApi(API_URLS.getEmailFromType);

  const moveEmailsToBinService = useApi(API_URLS.moveEmailsToBin);

  const deleteEmailService = useApi(API_URLS.deleteEmail);

  

  const emails = getEmailService.response as EmailType[] | undefined;


  const selectedAllEmails = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const selectedMails = getEmailService?.response?.map(
        (email: EmailType) => email._id
      );
      setSelectedEmails(selectedMails); // array of _id strings
    } else {
      setSelectedEmails([]);
    }
  };

  const deleteSelectedEmails = () => {
    if (type === "bin") {
      deleteEmailService.call(selectedEmails);
    } else {
      moveEmailsToBinService.call(selectedEmails);
    }
    setRefreshScreen((prev) => (!prev ? true : false));
  };

  return (
    <>
      <Box
        style={{

          ...(openLBar
            ? { marginLeft: 250, width: "calc(100% - 250px)" }
            : { width: "100%" }),

         

      }}

      >

        <Box display="flex"
      justifyContent="space-between"
      alignItems="center"
      padding="0px 10px"
      >

          <Box
            style={{
             display:"flex", alignItems:"center", gap:1
            }}
          >
            <Checkbox size="small" onChange={(e) => selectedAllEmails(e)} />

            <DeleteOutline
              onClick={() => {
                deleteSelectedEmails();
              }}
              style={{ cursor: "pointer", color:"#717b71ff" }}
            />

            <IconButton>
              <RefreshOutlined />
            </IconButton>
            <IconButton>
              <MoreVert />
            </IconButton>
          </Box>

          <Box 
          sx ={{
              display:"flex", alignItems:"center"
          }}
            
          >
            <Typography variant="body2">1-50 of 303</Typography>
            <IconButton>
              <ChevronLeft />
            </IconButton>
            <IconButton>
              <ChevronRight />
            </IconButton>
           
              <IconButton >
              <KeyboardOutlined />
            </IconButton>
            <IconButton>
              <ArrowDropDown />
            </IconButton>
            
            
          </Box>
        </Box>

        {
          <List
          style={{
            overflowX:"hidden"
          }}
          >
            {emails?.length ? (
              emails.map((email) => (
                <Email
                  key={email._id}
                  email={email}
                  selectedEmails={selectedEmails}
                  setRefreshScreen={setRefreshScreen}
                  setSelectedEmails={setSelectedEmails}
                />
              ))
            ) : (
              <NoMails message={EMPTY_TABS[type ?? "inbox"]} />
            )}
          </List>
        }
      </Box>
    </>
  );
};

export default Emails;
