'use client';

import { useState } from 'react';
import { EmailData, EmailAttachment } from '@/lib/gmail';

interface AttachmentDownloadProps {
  attachment: EmailAttachment;
  emailId: string;
}

export function AttachmentDownload({ attachment, emailId }: AttachmentDownloadProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);

      // In a real implementation, you would fetch the attachment data from the server
      // For now, we'll simulate the download
      alert(`Downloading: ${attachment.filename}\nSize: ${(attachment.size / 1024).toFixed(2)} KB\nType: ${attachment.mimeType}`);
    } catch (error) {
      console.error('Error downloading attachment:', error);
      alert('Failed to download attachment');
    } finally {
      setIsDownloading(false);
    }
  };

  // Format file size for display
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex items-center justify-between p-4 bg-card border rounded-lg hover:bg-accent transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
            <path d="M21.2 15.2A2.39 2.39 0 0 1 19 16a4 4 0 0 1-8 0 2.4 2.4 0 0 1-2.2-1.2l-2.1-4.2a2.4 2.4 0 0 1 0-2.2l4.2-8.4a2.39 2.39 0 0 1 2.2-1.2 4 4 0 0 1 8 0 2.4 2.4 0 0 1 2.2 1.2l2.1 4.2a2.4 2.4 0 0 1 0 2.2l-4.2 8.4Z" />
            <path d="M14 11.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5Z" />
            <path d="M16 10.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5Z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="font-medium truncate max-w-xs">{attachment.filename}</p>
          <p className="text-xs text-muted-foreground">{formatFileSize(attachment.size)}</p>
        </div>
      </div>
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="flex items-center gap-1 px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-md hover:opacity-90 disabled:opacity-50 transition-opacity"
      >
        {isDownloading ? (
          <>
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Downloading...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            Download
          </>
        )}
      </button>
    </div>
  );
}

interface EmailWithAttachmentsProps {
  email: EmailData;
}

// Helper function to process content with links and images
function processContent(content: string | undefined, teaser: string | undefined): string {
  if (!content) {
    // If no content, return the teaser
    if (teaser) {
      return teaser;
    }
    return "No content available for this email.";
  }

  // First, ensure we're not duplicating attributes by cleaning up any existing attributes
  let processed = content;

  // Remove duplicate class attributes to prevent issues
  processed = processed.replace(/class="([^"]*?)"\s*class="([^"]*?)"/g, 'class="$1 $2"');

  // Remove duplicate style attributes to prevent issues
  processed = processed.replace(/style="([^"]*?)"\s*style="([^"]*?)"/g, 'style="$1 $2"');

  // Ensure images in the content are properly styled if they have img tags
  processed = processed.replace(/<img\s+([^>]*)>/gi, (match) => {
    // Check if class attribute already exists
    if (match.includes('class="')) {
      // If class exists, append to it without duplication
      return match.replace(/class="(.*?)"/, (classMatch, classValue) =>
        classMatch.replace(classValue, `${classValue} max-w-full h-auto my-2 rounded-md`)
      );
    } else {
      // If class doesn't exist, add it before the closing '>'
      return match.replace(/\s*\/?>$/, ' class="max-w-full h-auto my-2 rounded-md" style="display:block;"$&');
    }
  });

  // Handle plain image URLs if they're not already in <img> tags
  processed = processed.replace(
    /(?<!href="|src="|">|[()"])(https?:\/\/[^\s<>"{}|\\^`\[\]]+\.(jpg|jpeg|png|gif|webp)(\?[^\s<>"{}]*)?)/gi,
    (url) => `<img src="${url}" alt="Embedded image" class="max-w-full h-auto my-2 rounded-md" />`
  );

  // Make email addresses clickable, avoiding ones already in mailto links
  processed = processed.replace(
    /(?<!mailto:|">|href=|src=)\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    (emailAddr) => `<a href="mailto:${emailAddr}" class="text-blue-600 hover:underline">${emailAddr}</a>`
  );

  return processed;
}

interface EmailImageProps {
  imageData: string;
  index: number;
}

// Component for handling individual email images with error fallback
function EmailImage({ imageData, index }: EmailImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="bg-muted flex items-center justify-center p-4 rounded-lg">
        <span className="text-muted-foreground">Failed to load image</span>
      </div>
    );
  }

  return (
    <img
      src={`data:image/jpeg;base64,${imageData}`}
      alt={`Embedded image ${index + 1}`}
      className="w-full h-auto object-contain"
      onError={() => setHasError(true)}
    />
  );
}

export function EmailWithAttachments({ email }: EmailWithAttachmentsProps) {
  const processedContent = processContent(email.content, email.teaser);

  return (
    <div className="space-y-4">
      {/* Render the email content with proper image handling */}
      <div
        className="prose prose-sm max-w-none break-words prose-headings:font-semibold prose-a:text-blue-600 prose-a:underline prose-blockquote:border-l-2 prose-blockquote:border-primary prose-pre:bg-muted prose-pre:rounded-md prose-hr:my-4 prose-hr:border-t prose-hr:border-border prose-p:mb-3"
        dangerouslySetInnerHTML={{
          __html: processedContent
        }}
      />

      {/* Display additional images from email data if any */}
      {email.images && email.images.length > 0 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {email.images.map((imageData, index) => (
            <div key={index} className="border rounded-lg overflow-hidden break-inside-avoid">
              <EmailImage imageData={imageData} index={index} />
            </div>
          ))}
        </div>
      )}

      {/* Display attachments */}
      {email.attachments && email.attachments.length > 0 && (
        <div className="mt-6 space-y-3">
          <h4 className="font-medium flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.55 8.55" />
            </svg>
            Attachments ({email.attachments.length})
          </h4>
          <div className="space-y-2">
            {email.attachments.map((attachment) => (
              <AttachmentDownload
                key={attachment.id}
                attachment={attachment}
                emailId={email.id}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}