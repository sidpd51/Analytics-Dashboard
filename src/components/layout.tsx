import { Outlet } from "react-router";
import { AppSidebar } from "./AppSidebar";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";

export default function Layout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="w-full px-4 pt-3">
                <SidebarTrigger />
                <Outlet />
            </main>
        </SidebarProvider>
    )
}