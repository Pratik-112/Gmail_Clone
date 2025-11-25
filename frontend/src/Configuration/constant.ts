export const emptyProfilePic = 'https://ssl.gstatic.com/ui/v1/icons/mail/profile_mask2.png';
export type MailboxType =
  | "inbox"
  | "starred"
  | "snoozed"
  | "sent"
  | "drafts"
  | "purchases"
  | "important"
  | "scheduled"
  | "all_mail"
  | "spam"
  | "bin"
  | "managesubscriptions"
  | "managelabels"
  | "createnewlabel";

export const EMPTY_TABS: Record<
  MailboxType,
  { heading: string; subHeading: string }
> = {
  inbox: {
    heading: "Your inbox is empty",
    subHeading: "Mails that don't appear in other tabs will be shown here.",
  },
  starred: {
    heading: "No starred messages",
    subHeading: "Stars let you give messages a special status to make them easier to find.",
  },
  snoozed: {
    heading: "No snoozed messages",
    subHeading: "Snoozed messages will appear here until their scheduled time.",
  },
  sent: {
    heading: "No sent messages",
    subHeading: "Send one now to see it appear here.",
  },
  drafts: {
    heading: "You don't have any saved drafts.",
    subHeading: "Saving a draft allows you to keep a message you aren't ready to send yet.",
  },
  purchases: {
    heading: "No purchase emails",
    subHeading: "All purchase receipts and order confirmations will appear here.",
  },
  important: {
    heading: "No important messages",
    subHeading: "Mark emails as important to keep track of them here.",
  },
  scheduled: {
    heading: "No scheduled emails",
    subHeading: "Scheduled messages will show up here until they are sent.",
  },
  all_mail: {
    heading: "No messages",
    subHeading: "All your emails from every folder will appear here.",
  },
  spam: {
    heading: "No spam messages",
    subHeading: "Suspicious or junk emails will appear here.",
  },
  bin: {
    heading: "No conversations in Bin.",
    subHeading: "",
  },
  managesubscriptions: {
    heading: "No subscriptions",
    subHeading: "Manage your email subscriptions here.",
  },
  managelabels: {
    heading: "No labels",
    subHeading: "Manage your custom labels here.",
  },
  createnewlabel: {
    heading: "No label created yet",
    subHeading: "You can create a new label to organize your emails.",
  }
}