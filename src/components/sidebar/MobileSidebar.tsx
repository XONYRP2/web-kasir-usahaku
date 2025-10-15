"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import SidebarInner from "./Side-bar";

interface Team {
  name: string;
  logo: React.ElementType;
  plan: string;
}

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface Organization {
  teams: Team[];
}

interface MobileSidebarProps {
  dataActive?: Organization | null;
  user?: User | null;
}

const MobileSidebar: React.FC<MobileSidebarProps> = ({ dataActive, user }) => {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="p-0 w-72">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SidebarInner user={user} dataActive={dataActive} />
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
