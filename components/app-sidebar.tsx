"use client"

import * as React from "react"
import { ArchiveX, File, Inbox, Send, Trash2, Mail } from "lucide-react"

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
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row border-r border-border bg-sidebar"
      {...props}
    >
      {/* Main navigation sidebar - icon only */}
      <Sidebar
        collapsible="none"
        className="w-[var(--sidebar-width-icon)] border-r border-border bg-sidebar backdrop-blur-xl"
      >
        <SidebarHeader className="border-b border-border p-4">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                <a href="/dashboard">
                  <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Mail className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium text-sidebar-foreground">ZenBox</span>
                    <span className="truncate text-xs text-sidebar-accent-foreground">Email Client</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarGroup className="py-0">
            <SidebarGroupContent>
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
                      className="rounded-lg px-2.5 py-2 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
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
        <SidebarFooter className="border-t border-border p-2">
          <NavUser />
        </SidebarFooter>
      </Sidebar>

      {/* Email list sidebar - visible on medium screens and up */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex bg-sidebar backdrop-blur-xl">
        <SidebarHeader className="p-4 border-b border-border">
          <div className="flex w-full items-center justify-between">
            <div className="text-lg font-semibold text-sidebar-foreground">
              {activeItem?.title}
            </div>
            <Label className="flex items-center gap-2 text-sm text-sidebar-foreground">
              <span>Unreads</span>
              <Switch className="data-[state=checked]:bg-sidebar-primary data-[state=checked]:text-sidebar-primary-foreground" />
            </Label>
          </div>
          <SidebarInput
            placeholder="Search emails..."
            className="bg-sidebar text-sidebar-foreground border border-border focus-visible:ring-1 focus-visible:ring-sidebar-ring"
          />
        </SidebarHeader>
        <SidebarContent className="overflow-y-auto">
          <SidebarGroup className="px-2">
            <SidebarGroupContent>
              {mails.length > 0 ? (
                mails.map((mail) => (
                  <SidebarMenuItem key={mail.id} className="w-full">
                    <SidebarMenuButton
                      className={`w-full p-4 text-sm justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground ${
                        selectedEmail?.id === mail.id
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      }`}
                      onClick={() => onEmailSelect?.(mail)}
                    >
                      <div className="flex w-full items-start gap-3 min-w-0">
                        {/* Unread indicator */}
                        {!mail.isRead && (
                          <div className={`h-2 w-2 rounded-full flex-shrink-0 mt-3 ${
                            selectedEmail?.id === mail.id ? 'bg-sidebar-primary-foreground' : 'bg-sidebar-primary'
                          }`}></div>
                        )}
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs flex-shrink-0 ${
                          selectedEmail?.id === mail.id
                            ? 'bg-sidebar-primary-foreground text-sidebar-primary'
                            : !mail.isRead
                              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                              : 'bg-sidebar-accent text-sidebar-accent-foreground'
                        }`}>
                          {mail.sender.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between min-w-0">
                            <span className={`truncate ${!mail.isRead ? 'font-semibold' : 'font-medium'}`}>
                              {mail.sender}
                            </span>
                            <span className={`text-xs whitespace-nowrap ml-2 flex-shrink-0 ${
                              selectedEmail?.id === mail.id ? 'text-sidebar-primary-foreground/70' : 'text-sidebar-foreground/70'
                            }`}>
                              {mail.date}
                            </span>
                          </div>
                          <div className="mt-1 min-w-0">
                            <span className={`truncate block ${
                              selectedEmail?.id === mail.id
                                ? (!mail.isRead ? 'font-bold' : 'font-medium')
                                : (!mail.isRead ? 'font-semibold' : 'font-medium')
                            }`}>
                              {mail.subject}
                            </span>
                          </div>
                          <p className={`line-clamp-2 text-xs mt-1 break-words ${
                            selectedEmail?.id === mail.id ? 'text-sidebar-primary-foreground/60' : 'text-sidebar-foreground/60'
                          }`}>
                            {mail.teaser}
                          </p>
                        </div>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              ) : (
                <div className="p-6 text-center text-sm text-sidebar-foreground/60">
                  <div className="mx-auto h-12 w-12 rounded-full bg-sidebar-accent flex items-center justify-center mb-3">
                    <Mail className="h-5 w-5 text-sidebar-accent-foreground" />
                  </div>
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