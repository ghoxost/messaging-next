"use client";

import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const users = [
  {
    id: 1,
    name: "Aneka",
    avatar:
      "https://api.dicebear.com/9.x/lorelei/svg?seed=Aneka/svg?mouth=sad05",
  },
  {
    id: 2,
    name: "Daniel",
    avatar:
      "https://api.dicebear.com/9.x/lorelei/svg?seed=Aneka/svg?mouth=happy11",
  },
  {
    id: 3,
    name: "Claire",
    avatar:
      "https://api.dicebear.com/9.x/lorelei/svg?seed=Aneka/svg?mouth=happy06",
  },
];

export function ButtonIcon() {
  return (
    <Button
      variant="secondary"
      size="icon"
      className="h-full w-20 border border-gray-400"
    >
      <SendIcon />
    </Button>
  );
}

export default function Page() {
  const [activeUser, setActiveUser] = useState<number | null>(null);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="text-lg font-semibold">Users</SidebarHeader>
        <SidebarContent>
          <ul className="space-y-1">
            {users.map((user) => {
              const isActive = activeUser === user.id;
              return (
                <li
                  key={user.id}
                  onClick={() => setActiveUser(user.id)}
                  className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors 
                    ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-muted"
                    }`}
                >
                  <Avatar className="h-9 w-9 border border-black">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-500 text-white font-bold">
                      {user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{user.name}</span>
                </li>
              );
            })}
          </ul>
        </SidebarContent>
      </Sidebar>

      <main className="flex-1 p-4 flex flex-col">
        <SidebarTrigger />

        {activeUser ? (
          <div className="flex flex-col h-full">
            <h1 className="text-2xl font-bold mb-4">
              {users.find((u) => u.id === activeUser)?.name}
            </h1>

            <div className="flex-1 border border-gray-400 rounded-md p-4 mb-4 overflow-y-auto">
              <p className="text-muted-foreground"></p>
            </div>

            <div className="flex items-center gap-2">
              <Textarea
                placeholder="Type your message..."
                className="w-full resize-none border border-gray-400"
              />
              <ButtonIcon />
            </div>
          </div>
        ) : (
          <h1 className="text-2xl font-bold text-muted-foreground"></h1>
        )}
      </main>
    </SidebarProvider>
  );
}
