"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useState, useMemo } from "react";
import { EmailData } from "@/lib/gmail";
import { EmailWithAttachments } from "@/components/email-attachments";
import { Reply, ReplyAll, Forward, Archive, Trash2, ArchiveRestore, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmailDashboardClientProps {
  initialEmails: EmailData[];
  defaultEmail: EmailData | null;
}

export function EmailDashboardClient({ initialEmails, defaultEmail }: EmailDashboardClientProps) {
  const [emails, setEmails] = useState<EmailData[]>(initialEmails);
  const [selectedEmail, setSelectedEmail] = useState<EmailData | null>(defaultEmail);
  const [currentFolder, setCurrentFolder] = useState<'inbox' | 'drafts' | 'sent' | 'junk' | 'trash'>('inbox');
  const [isLoading, setIsLoading] = useState(false);

  // Memoize the filtered emails to avoid unnecessary recalculations
  const filteredEmails = useMemo(() => {
    switch(currentFolder) {
      case 'inbox':
        return emails.filter(email => !email.labels?.includes('DRAFT') && !email.labels?.includes('SPAM') && !email.labels?.includes('TRASH'));
      case 'drafts':
        return emails.filter(email => email.labels?.includes('DRAFT'));
      case 'sent':
        return emails.filter(email => email.labels?.includes('SENT'));
      case 'junk':
        return emails.filter(email => email.labels?.includes('SPAM'));
      case 'trash':
        return emails.filter(email => email.labels?.includes('TRASH'));
      default:
        return emails;
    }
  }, [emails, currentFolder]);

  const handleEmailSelect = (email: EmailData) => {
    // Mark email as read when selected for UI purposes
    // (actual marking as read would happen via API call in a real implementation)
    setIsLoading(true);
    setTimeout(() => {
      if (!email.isRead) {
        // Simulate marking as read locally
        const updatedEmail: EmailData = { ...email, isRead: true };
        setSelectedEmail(updatedEmail);

        // Update the list to show this email as read
        const updatedEmails = emails.map(e =>
          e.id === email.id ? { ...e, isRead: true } : e
        );
        setEmails(updatedEmails);
      } else {
        setSelectedEmail(email);
      }
      setIsLoading(false);
    }, 200); // Simulate a small delay for better UX
  };

  const handleMarkAsRead = async () => {
    if (selectedEmail) {
      setIsLoading(true);
      try {
        // Update the selected email read status locally
        setSelectedEmail({ ...selectedEmail, isRead: true });

        // Update the emails list
        const updatedEmails = emails.map(email =>
          email.id === selectedEmail.id ? { ...email, isRead: true } : email
        );
        setEmails(updatedEmails);

        // In a real implementation, this would call an API endpoint
        // await markEmailAsRead(selectedEmail.id, true);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleMarkAsUnread = async () => {
    if (selectedEmail) {
      setIsLoading(true);
      try {
        // Update the selected email read status locally
        setSelectedEmail({ ...selectedEmail, isRead: false });

        // Update the emails list
        const updatedEmails = emails.map(email =>
          email.id === selectedEmail.id ? { ...email, isRead: false } : email
        );
        setEmails(updatedEmails);

        // In a real implementation, this would call an API endpoint
        // await markEmailAsRead(selectedEmail.id, false);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleMoveToTrash = async () => {
    if (selectedEmail) {
      setIsLoading(true);
      try {
        // Remove the email from the current list
        const updatedEmails = emails.filter(email => email.id !== selectedEmail.id);
        setEmails(updatedEmails);

        // Clear the selected email
        setSelectedEmail(null);

        // In a real implementation, this would call an API endpoint
        // await moveEmailToTrash(selectedEmail.id);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleMoveToInbox = async () => {
    if (selectedEmail) {
      setIsLoading(true);
      try {
        // Remove the email from the current list
        const updatedEmails = emails.filter(email => email.id !== selectedEmail.id);
        setEmails(updatedEmails);

        // Clear the selected email
        setSelectedEmail(null);

        // In a real implementation, this would call an API endpoint
        // await moveEmailToInbox(selectedEmail.id);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDeletePermanently = async () => {
    if (selectedEmail) {
      setIsLoading(true);
      try {
        // Remove the email from the current list
        const updatedEmails = emails.filter(email => email.id !== selectedEmail.id);
        setEmails(updatedEmails);

        // Clear the selected email
        setSelectedEmail(null);

        // In a real implementation, this would call an API endpoint
        // await deleteEmail(selectedEmail.id);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "350px",
        } as React.CSSProperties
      }
    >
      <AppSidebar
        userEmails={filteredEmails}
        onEmailSelect={handleEmailSelect}
        selectedEmail={selectedEmail}
        currentFolder={currentFolder}
      />
      <SidebarInset>
        <header className="bg-background sticky top-0 z-10 flex shrink-0 items-center gap-2 border-b p-4 min-h-16">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb className="flex-1 min-w-0">
            <BreadcrumbList className="truncate">
              <BreadcrumbItem className="hidden md:block truncate">
                <BreadcrumbLink href="/dashboard" className="truncate">All Inboxes</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem className="truncate">
                <BreadcrumbPage className="capitalize truncate">{currentFolder}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="text-sm text-muted-foreground">
              {filteredEmails.length} {filteredEmails.length === 1 ? 'email' : 'emails'}
            </div>
          </div>
        </header>
        <div className="flex flex-1 overflow-y-auto">
          {isLoading ? (
            // Show loading state when email is being fetched
            <div className="flex items-center justify-center h-full w-full">
              <div className="flex flex-col items-center gap-4">
                <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                <p className="text-sm text-muted-foreground">Loading email...</p>
              </div>
            </div>
          ) : selectedEmail ? (
            // Show email detail in sidebar inset when one is selected
            <div className="p-6 max-w-4xl mx-auto w-full h-full overflow-y-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold break-words">{selectedEmail.subject}</h2>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                      {selectedEmail.sender.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold truncate">{selectedEmail.sender}</h3>
                      <p className="text-sm text-muted-foreground truncate">{selectedEmail.senderEmail}</p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground flex-shrink-0">
                    {selectedEmail.date}
                  </div>
                </div>
              </div>

              <div className="mb-6 py-2">
                <EmailWithAttachments email={selectedEmail} />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t">
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                    <Reply className="h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                    <ReplyAll className="h-4 w-4" />
                    Reply All
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                    <Forward className="h-4 w-4" />
                    Forward
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentFolder === 'trash' ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleMoveToInbox}
                        className="gap-2 whitespace-nowrap"
                      >
                        <ArchiveRestore className="h-4 w-4" />
                        Move to Inbox
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDeletePermanently}
                        className="gap-2 whitespace-nowrap"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete Permanently
                      </Button>
                    </>
                  ) : (
                    <>
                      {selectedEmail.isRead ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleMarkAsUnread}
                          className="gap-2 whitespace-nowrap"
                        >
                          <Mail className="h-4 w-4" />
                          Mark Unread
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleMarkAsRead}
                          className="gap-2 whitespace-nowrap"
                        >
                          <Mail className="h-4 w-4" />
                          Mark Read
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleMoveToTrash}
                        className="gap-2 whitespace-nowrap"
                      >
                        <Trash2 className="h-4 w-4" />
                        Move to Trash
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            // Show placeholder when no email is selected
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <div className="max-w-md space-y-6">
                <div className="mx-auto h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    className="h-12 w-12 text-primary"
                    fill="none"
                    height="24"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 4H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Welcome to Zen Mail</h3>
                  <p className="text-base text-muted-foreground max-w-sm mx-auto">
                    Select an email from the list to start reading your messages.
                    Zen Mail provides a clean, distraction-free experience for managing your Gmail.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="bg-card border rounded-lg p-4">
                    <div className="text-foreground font-medium text-sm">Inbox</div>
                    <div className="text-3xl font-bold mt-2">{emails.filter(e => !e.labels?.includes('DRAFT') && !e.labels?.includes('SPAM') && !e.labels?.includes('TRASH')).length}</div>
                  </div>
                  <div className="bg-card border rounded-lg p-4">
                    <div className="text-foreground font-medium text-sm">Unread</div>
                    <div className="text-3xl font-bold mt-2">{emails.filter(e => !e.isRead).length}</div>
                  </div>
                  <div className="bg-card border rounded-lg p-4">
                    <div className="text-foreground font-medium text-sm">Today</div>
                    <div className="text-3xl font-bold mt-2">{emails.filter(e => e.date.includes('Today')).length}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}