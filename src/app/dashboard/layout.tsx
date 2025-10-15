import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";
import { email } from "zod";
import MobileSidebar from "@/components/sidebar/MobileSidebar";
import { UserMobile } from "@/components/sidebar/user-mobile";
import { User } from "lucide-react";
import { Avatar } from "@radix-ui/react-avatar";
import AppSidebar from "@/components/app-sidebar";

export default function Layout({ children}: { children: React.ReactNode }) {
  const user = {
    name: "Tes",
    email: "tes@mailinator.com",
    avatar: ""
  }


  return (
    <SidebarProvider>
      <div className="flex w-full">
        <div className="hidden lg:block">
      <AppSidebar/>
        </div>
      
     <div className="w-full">
      <header className="flex h-12 items-center justify-between border-b px-4 lg:hidden sticky z-10 top-0 bg-white">
        <MobileSidebar dataActive={null} user={user} />
        <UserMobile user={user}/>
      </header>
     
      <main className="flex-1 overflow-y-auto">

        {children}
      </main>
      </div>
      </div>
    </SidebarProvider>
  )
}