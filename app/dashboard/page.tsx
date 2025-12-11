import { AppSidebar } from "@/components/app-sidebar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { fetchUserEmails } from "@/lib/gmail";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { EmailDashboardClient } from "@/components/email-dashboard-client";

export default async function Page() {
  const session = await auth();

  if (!session?.user) {
    redirect('/');
  }

  // Fetch all emails initially (we'll manage folders on the client side)
  const emails = await fetchUserEmails();
  const defaultEmail = emails.length > 0 ? emails[0] : null;

  return (
    <EmailDashboardClient initialEmails={emails} defaultEmail={defaultEmail} />
  );
}
