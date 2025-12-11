import { auth } from '@/app/api/auth/[...nextauth]/route';
import { google } from 'googleapis';

export interface EmailAttachment {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
}

export interface EmailData {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  date: string;
  teaser: string;
  content?: string;
  attachments?: EmailAttachment[];
  images?: string[]; // Base64 encoded images
  isRead?: boolean;
  labels?: string[];
}

// Helper function to get Gmail API instance
async function getGmailClient() {
  try {
    const session = await auth();

    if (!session?.user || !session.accessToken) {
      throw new Error('User not authenticated or missing access token');
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({
      access_token: session.accessToken,
    });

    return google.gmail({ version: 'v1', auth: oauth2Client });
  } catch (error) {
    console.error('Error creating Gmail client:', error);
    throw error;
  }
}

// Function to decode Gmail message data
function decodeMessageData(data: string | null | undefined): string {
  if (!data) return '';

  // Replace URL-safe base64 characters
  let base64String = data.replace(/-/g, '+').replace(/_/g, '/');

  // Add padding if necessary
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  base64String += padding;

  try {
    const decoded = atob(base64String);
    return decodeURIComponent(escape(decoded));
  } catch (e) {
    // If decoding fails, return the original string
    return data;
  }
}

// Function to extract email parts (subject, sender, etc.) from Gmail message
function extractEmailParts(message: any): Partial<EmailData> {
  if (!message || !message.payload) return {};

  const headers = message.payload.headers || [];
  const parts = message.payload.parts || [];
  const fullParts = message.payload.body ? [message.payload] : parts;

  const result: Partial<EmailData> = {
    id: message.id,
    labels: message.labelIds || [],
  };

  // Extract headers
  for (const header of headers) {
    const name = header.name?.toLowerCase();
    const value = header.value;

    if (name === 'from') {
      // Parse sender name and email
      const match = value?.match(/^(.+?)\s*<(.+?)>$/);
      if (match) {
        result.sender = match[1].replace(/^"|"$/g, '');
        result.senderEmail = match[2];
      } else {
        result.sender = value || '';
        result.senderEmail = value || '';
      }
    } else if (name === 'subject') {
      result.subject = value || 'No Subject';
    } else if (name === 'date') {
      // Convert date to readable format
      const date = new Date(value || '');
      const now = new Date();
      const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

      if (diffHours < 24) {
        result.date = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else {
        result.date = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
      }
    }
  }

  // Extract message body
  let bodyData = '';
  let bodyMimeType = '';

  // Look for the body in the parts
  for (const part of fullParts) {
    if (part.mimeType === 'text/plain' || part.mimeType === 'text/html') {
      bodyData = part.body?.data || '';
      bodyMimeType = part.mimeType;
      break;
    }
  }

  // If no body found, look for body in multipart
  if (!bodyData && parts && parts.length > 0) {
    for (const part of parts) {
      if (part.mimeType === 'text/plain' || part.mimeType === 'text/html') {
        bodyData = part.body?.data || '';
        bodyMimeType = part.mimeType;
        break;
      }
    }
  }

  if (bodyData) {
    let decodedBody = decodeMessageData(bodyData);

    if (bodyMimeType === 'text/plain') {
      // Convert plain text to HTML, being careful about existing HTML-like text
      // First, escape any HTML special characters to prevent XSS
      decodedBody = decodedBody
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      // Convert plain text to HTML
      result.content = decodedBody.replace(/\n/g, '<br>');
      // Extract teaser (first 100 characters)
      result.teaser = decodedBody.replace(/<br>/g, ' ').substring(0, 100) + (decodedBody.length > 100 ? '...' : '');
    } else {
      // HTML content - clean and normalize
      // Remove any script tags for security
      decodedBody = decodedBody.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      result.content = decodedBody;
      // Extract teaser from HTML (strip HTML tags)
      const stripped = decodedBody.replace(/<[^>]*>/g, '').substring(0, 100);
      result.teaser = stripped + (decodedBody.length > 100 ? '...' : '');
    }
  } else {
    result.teaser = 'No content available';
  }

  // Determine if email is read based on labels
  result.isRead = !(message.labelIds || []).includes('UNREAD');

  return result;
}

// Function to fetch emails from the last 2-3 months
export async function fetchUserEmails(): Promise<EmailData[]> {
  try {
    const gmail = await getGmailClient();

    // Calculate date from 2-3 months ago (using 90 days as 3 months)
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
    const dateFilter = `after:${threeMonthsAgo.toISOString().split('T')[0]}`;

    // Fetch messages from the last 3 months
    const response = await gmail.users.messages.list({
      userId: 'me',
      q: dateFilter,
      maxResults: 50, // Fetch more than 10 to get a good selection
    });

    const messages = response.data.messages || [];

    // Fetch details for each message (with rate limiting)
    const emailPromises = messages.slice(0, 50).map(async (message) => {
      try {
        const messageResponse = await gmail.users.messages.get({
          userId: 'me',
          id: message.id!,
        });

        const emailData = extractEmailParts(messageResponse.data);
        return {
          id: emailData.id || '',
          sender: emailData.sender || 'Unknown Sender',
          senderEmail: emailData.senderEmail || 'unknown@example.com',
          subject: emailData.subject || 'No Subject',
          date: emailData.date || 'Unknown Date',
          teaser: emailData.teaser || 'No content available',
          content: emailData.content,
          attachments: emailData.attachments || [],
          images: emailData.images || [],
          isRead: emailData.isRead ?? true,
          labels: emailData.labels || [],
        } as EmailData;
      } catch (error) {
        console.error(`Error fetching message ${message.id}:`, error);
        return null;
      }
    });

    const emailDataArray = await Promise.all(emailPromises);
    const validEmails = emailDataArray.filter(email => email !== null) as EmailData[];

    // Sort by date (newest first) and return up to 50 emails (more than 10 as requested)
    const sortedEmails = validEmails
      .sort((a, b) => {
        // Sort by date - for this we need to parse the dates back to compare them
        // Since the date is formatted, we'll use the original message date if we can get it
        const aTime = new Date(a.date).getTime() || 0;
        const bTime = new Date(b.date).getTime() || 0;
        return bTime - aTime; // Newest first
      })
      .slice(0, 50); // Increased from 10 to 50 to show more emails

    return sortedEmails;

  } catch (error) {
    console.error('Error in fetchUserEmails:', error);
    // Return an empty array on error instead of mock data to be accurate
    return [];
  }
}

// Function to fetch emails by folder
export async function fetchEmailsByFolder(folder: 'inbox' | 'drafts' | 'sent' | 'junk' | 'trash'): Promise<EmailData[]> {
  try {
    const gmail = await getGmailClient();

    // Get the appropriate label for the folder
    let label: string;
    switch(folder) {
      case 'inbox':
        label = 'INBOX';
        break;
      case 'drafts':
        label = 'DRAFT';
        break;
      case 'sent':
        label = 'SENT';
        break;
      case 'junk':
        label = 'SPAM';
        break;
      case 'trash':
        label = 'TRASH';
        break;
      default:
        label = 'INBOX';
    }

    // Fetch messages for the specific folder
    const response = await gmail.users.messages.list({
      userId: 'me',
      labelIds: [label],
      maxResults: 50,
    });

    const messages = response.data.messages || [];

    // Fetch details for each message
    const emailPromises = messages.slice(0, 50).map(async (message) => {
      try {
        const messageResponse = await gmail.users.messages.get({
          userId: 'me',
          id: message.id!,
        });

        const emailData = extractEmailParts(messageResponse.data);
        return {
          id: emailData.id || '',
          sender: emailData.sender || 'Unknown Sender',
          senderEmail: emailData.senderEmail || 'unknown@example.com',
          subject: emailData.subject || 'No Subject',
          date: emailData.date || 'Unknown Date',
          teaser: emailData.teaser || 'No content available',
          content: emailData.content,
          attachments: emailData.attachments || [],
          images: emailData.images || [],
          isRead: emailData.isRead ?? true,
          labels: emailData.labels || [],
        } as EmailData;
      } catch (error) {
        console.error(`Error fetching message ${message.id}:`, error);
        return null;
      }
    });

    const emailDataArray = await Promise.all(emailPromises);
    const validEmails = emailDataArray.filter(email => email !== null) as EmailData[];

    // Sort by date (newest first) and limit to the last 20
    const sortedEmails = validEmails
      .sort((a, b) => {
        const aTime = new Date(a.date).getTime() || 0;
        const bTime = new Date(b.date).getTime() || 0;
        return bTime - aTime; // Newest first
      })
      .slice(0, 20);

    return sortedEmails;
  } catch (error) {
    console.error(`Error in fetchEmailsByFolder for ${folder}:`, error);
    return [];
  }
}

// Function to fetch a specific email detail
export async function fetchEmailDetail(emailId: string): Promise<EmailData | null> {
  try {
    const gmail = await getGmailClient();

    const response = await gmail.users.messages.get({
      userId: 'me',
      id: emailId,
    });

    const emailData = extractEmailParts(response.data);
    return {
      id: emailData.id || '',
      sender: emailData.sender || 'Unknown Sender',
      senderEmail: emailData.senderEmail || 'unknown@example.com',
      subject: emailData.subject || 'No Subject',
      date: emailData.date || 'Unknown Date',
      teaser: emailData.teaser || 'No content available',
      content: emailData.content,
      attachments: emailData.attachments || [],
      images: emailData.images || [],
      isRead: emailData.isRead ?? true,
      labels: emailData.labels || [],
    } as EmailData;

  } catch (error) {
    console.error(`Error in fetchEmailDetail for email ${emailId}:`, error);
    return null;
  }
}

// Function to mark email as read/unread
export async function markEmailAsRead(emailId: string, read: boolean = true): Promise<boolean> {
  try {
    const gmail = await getGmailClient();

    await gmail.users.messages.modify({
      userId: 'me',
      id: emailId,
      requestBody: {
        removeLabelIds: read ? ['UNREAD'] : [],
        addLabelIds: read ? [] : ['UNREAD'],
      },
    });

    return true;
  } catch (error) {
    console.error(`Error marking email ${emailId} as ${read ? 'read' : 'unread'}:`, error);
    return false;
  }
}

// Function to move email to trash
export async function moveEmailToTrash(emailId: string): Promise<boolean> {
  try {
    const gmail = await getGmailClient();

    await gmail.users.messages.trash({
      userId: 'me',
      id: emailId,
    });

    return true;
  } catch (error) {
    console.error(`Error moving email ${emailId} to trash:`, error);
    return false;
  }
}

// Function to move email from trash to inbox
export async function moveEmailToInbox(emailId: string): Promise<boolean> {
  try {
    const gmail = await getGmailClient();

    await gmail.users.messages.untrash({
      userId: 'me',
      id: emailId,
    });

    return true;
  } catch (error) {
    console.error(`Error moving email ${emailId} to inbox:`, error);
    return false;
  }
}

// Function to permanently delete email
export async function deleteEmail(emailId: string): Promise<boolean> {
  try {
    const gmail = await getGmailClient();

    await gmail.users.messages.delete({
      userId: 'me',
      id: emailId,
    });

    return true;
  } catch (error) {
    console.error(`Error permanently deleting email ${emailId}:`, error);
    return false;
  }
}