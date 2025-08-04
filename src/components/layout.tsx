import { Outlet } from "react-router";
import { AppSidebar } from "./AppSidebar";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { useState } from "react";

export default function Layout() {
    const [open, setOpen] = useState(true)

    return (
        <SidebarProvider open={open} onOpenChange={setOpen}>
            <AppSidebar />
            <main className="w-full px-4 pt-3">
                <SidebarTrigger />
                <Outlet />
            </main>
        </SidebarProvider>
    )
}