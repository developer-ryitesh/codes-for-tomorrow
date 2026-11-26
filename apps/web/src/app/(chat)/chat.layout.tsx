import { Outlet } from "react-router";
import { useMediaQuery } from "@/shared/hooks";
import ContactsPage from "./contacts/contacts.page";
import ProfilePage from "../profile/profile.page";

export default function ChatLayout() {
   const screen = useMediaQuery();

   if (screen.md) {
      return (
         <div className="flex h-full">
            <aside className="hidden md:flex w-[270px] shrink-0 flex-col border-r border-gray-300 dark:border-zinc-800">
               {/* Contacts - Scrollable */}
               <div className="min-h-0 flex-1 overflow-y-auto">
                  <ContactsPage />
               </div>

               {/* Profile - Fixed Bottom */}
               <div className="shrink-0 border-t border-gray-200 dark:border-zinc-800">
                  <ProfilePage />
               </div>
            </aside>
            <main className="flex-1 h-full">
               <Outlet />
            </main>
         </div>
      );
   }
   return <Outlet />;
}
