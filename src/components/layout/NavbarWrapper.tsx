import { checkAdminAuth } from "@/lib/auth";
import Navbar from "./Navbar";

export default async function NavbarWrapper() {
  const isAdmin = await checkAdminAuth();

  return <Navbar isAdmin={isAdmin} />;
}
