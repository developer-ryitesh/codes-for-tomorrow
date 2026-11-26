import { authService } from "@/services/auth.service";
import { Button } from "@/shared/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { LogOutIcon } from "lucide-react";

export default function ProfilePage() {
   const dispatch = useAppDispatch();
   const { data: user } = useAppSelector((state) => state.authReducer.session);
   const logout = useAppSelector((state) => state.authReducer.logout);

   if (!user) return null;

   const fullName = `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || "User";

   const handleLogout = () => {
      dispatch(authService.logout.api());
   };

   return (
      <div className="border-t border-gray-200 p-3 dark:border-zinc-800 dark:bg-zinc-900">
         <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
               {user.first_name?.[0]?.toUpperCase()}
               {user.last_name?.[0]?.toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
               <h3 className="truncate text-xs font-semibold text-gray-900 dark:text-white">{fullName}</h3>
               <p className="truncate text-xs text-gray-500 dark:text-zinc-400">{user.email}</p>
            </div>

            <Button onClick={handleLogout} size="sm" className="gap-1" variant="destructive" disabled={logout.isLoading}>
               <LogOutIcon size={12} />
            </Button>
         </div>
      </div>
   );
}
