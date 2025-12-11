"use client"

import * as React from "react"
import { ArchiveX, Command, File, Inbox, Send, Trash2 } from "lucide-react"

import { NavUser } from "@/components/nav-user"
import { Label } from "@/components/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Switch } from "@/components/ui/switch"

// Define email type
export type EmailData = {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  date: string;
  teaser: string;
  content?: string;
  attachments?: { id: string; filename: string; size: number; mimeType: string }[];
  images?: string[]; // Base64 encoded images
  isRead?: boolean;
  labels?: string[];
};

// This is sample data
const defaultData = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Inbox",
      url: "#",
      icon: Inbox,
      isActive: true,
    },
    {
      title: "Drafts",
      url: "#",
      icon: File,
      isActive: false,
    },
    {
      title: "Sent",
      url: "#",
      icon: Send,
      isActive: false,
    },
    {
      title: "Junk",
      url: "#",
      icon: ArchiveX,
      isActive: false,
    },
    {
      title: "Trash",
      url: "#",
      icon: Trash2,
      isActive: false,
    },
  ],
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  userEmails?: EmailData[];
  onEmailSelect?: (email: EmailData) => void; // Add callback for email selection
  selectedEmail?: EmailData | null; // Add selected email prop
  currentFolder?: 'inbox' | 'drafts' | 'sent' | 'junk' | 'trash'; // Add current folder prop
}

export function AppSidebar({
  onEmailSelect,
  selectedEmail,
  currentFolder,
  ...props
}: AppSidebarProps) {
  const [activeItem, setActiveItem] = React.useState(defaultData.navMain[0])

  // Use userEmails prop if provided, otherwise use default data
  const [mails, setMails] = React.useState<EmailData[]>([]);

  React.useEffect(() => {
    if (props.userEmails) {
      setMails(props.userEmails);
    }
  }, [props.userEmails]);

  const { setOpen } = useSidebar()

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="/dashboard">
                  <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Command className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">Zen Mail</span>
                    <span className="truncate text-xs">Gmail Client</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {defaultData.navMain.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item)
                        // If we have user emails, we can sort them differently based on category
                        if (props.userEmails) {
                          let filteredEmails = [...props.userEmails];

                          // Filter emails based on the selected category
                          switch(item.title.toLowerCase()) {
                            case 'inbox':
                              // Show all emails that are not in other specific folders
                              filteredEmails = props.userEmails.filter(email =>
                                !email.labels?.some(label => ['DRAFT', 'SPAM', 'TRASH'].includes(label))
                              );
                              break;
                            case 'drafts':
                              // Show only draft emails
                              filteredEmails = props.userEmails.filter(email =>
                                email.labels?.includes('DRAFT')
                              );
                              break;
                            case 'sent':
                              // Show sent emails
                              filteredEmails = props.userEmails.filter(email =>
                                email.labels?.includes('SENT')
                              );
                              break;
                            case 'junk':
                              // Show spam/junk emails
                              filteredEmails = props.userEmails.filter(email =>
                                email.labels?.includes('SPAM')
                              );
                              break;
                            case 'trash':
                              // Show trash emails
                              filteredEmails = props.userEmails.filter(email =>
                                email.labels?.includes('TRASH')
                              );
                              break;
                            default:
                              break;
                          }

                          setMails(filteredEmails);
                        } else {
                          setMails([]);
                        }
                        setOpen(true)
                      }}
                      isActive={activeItem?.title === item.title}
                      className="px-2.5 md:px-2"
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
      </Sidebar>

      {/* This is the second sidebar - showing email list */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarHeader className="gap-3.5 border-b p-4">
          <div className="flex w-full items-center justify-between">
            <div className="text-foreground text-base font-medium">
              {activeItem?.title}
            </div>
            <Label className="flex items-center gap-2 text-sm">
              <span>Unreads</span>
              <Switch className="shadow-none" />
            </Label>
          </div>
          <SidebarInput placeholder="Search emails..." />
        </SidebarHeader>
        <SidebarContent className="overflow-y-auto">
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              {mails.length > 0 ? (
                mails.map((mail) => (
                  <div
                    key={mail.id}
                    className={`hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex flex-col gap-2 p-4 text-sm leading-tight last:border-b-0 cursor-pointer border-b transition-colors ${
                      selectedEmail?.id === mail.id ? 'bg-sidebar-accent' : ''
                    }`}
                    onClick={() => onEmailSelect?.(mail)}
                  >
                    <div className="flex w-full items-start gap-3 min-w-0">
                      {/* Unread indicator - blue circle for unread emails */}
                      {!mail.isRead && (
                        <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-2.5"></div>
                      )}
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full text-primary-foreground text-xs flex-shrink-0 ${
                        !mail.isRead ? 'bg-primary' : 'bg-muted text-muted-foreground'
                      }`}>
                        {mail.sender.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between min-w-0">
                          <span className={`truncate ${!mail.isRead ? 'font-semibold' : 'font-medium'}`}>
                            {mail.sender}
                          </span>
                          <span className="text-xs text-muted-foreground whitespace-nowrap ml-2 flex-shrink-0">
                            {mail.date}
                          </span>
                        </div>
                        <div className="mt-1 min-w-0">
                          <span className={`truncate block ${!mail.isRead ? 'font-semibold' : 'font-medium'}`}>
                            {mail.subject}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs text-muted-foreground mt-1 break-words">
                          {mail.teaser}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  <p>No {activeItem?.title.toLowerCase()} emails</p>
                  {activeItem?.title.toLowerCase() === 'inbox' && (
                    <p className="text-xs mt-1">Check back later for new messages</p>
                  )}
                </div>
              )}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  );
}