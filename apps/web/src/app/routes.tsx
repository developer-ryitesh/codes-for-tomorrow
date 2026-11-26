import NotFoundPage from "@/app/404/not-found.page";
import { Navigate, Outlet, Route, Routes } from "react-router";
import LoginPage from "./auth/login/login.page";
import RegisterPage from "./auth/register/register";
import ChatLayout from "./(chat)/chat.layout";
import AuthGuard from "@/guards/auth.guard";
import ChatPage from "./(chat)/chat/chat.page";
import EmptyChat from "./(chat)/messages/partials/EmptyChat";
import SearchPage from "./search/search.page";

export default function AppRoutes() {
   return (
      <Routes>
         <Route index element={<Navigate to="chat" replace />} />
         <Route path="auth" element={<Outlet />}>
            <Route index element={<Navigate to="login" replace />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
         </Route>
         <Route element={<AuthGuard />}>
            <Route path="search" element={<SearchPage />} />
            <Route path="chat" element={<ChatLayout />}>
               <Route index element={<Navigate to="contacts" replace />} />
               <Route path="contacts" element={<EmptyChat />} />
               <Route path="channels" element={<EmptyChat />} />
               <Route path="contacts/:id" element={<ChatPage />} />
               <Route path="channels/:id" element={<ChatPage />} />
            </Route>
         </Route>
         <Route path="*" element={<NotFoundPage />} />
      </Routes>
   );
}
