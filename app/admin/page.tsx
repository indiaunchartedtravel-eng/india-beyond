import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import AdminWorkspace from "./workspace";

export const metadata = { title: "India Uncharted AI | Business Workspace", robots: { index: false, follow: false } };
export default function AdminPage() {
  if (!verifyAdminToken(cookies().get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
  return <AdminWorkspace />;
}
