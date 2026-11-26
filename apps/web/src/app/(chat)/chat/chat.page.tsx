import { AsideMenu, Header } from "@/shared/components";
import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import MessagesPage from "../messages/messages.page";
import { useParams } from "react-router";
import { chatActions, chatService } from "@/services/chat.service";
import { messageService } from "@/services/message.service";
import NotFoundPage from "@/app/404/not-found.page";
import ChatLoading from "./partials/Loading";
import ContectDetails from "./partials/ContectDetails";

export default function ChatPage() {
   const { id } = useParams();
   const asideRef = useRef<any>(null);
   const scrollRef = useRef<HTMLDivElement | null>(null);
   const { chatDetails, onlineUsers } = useAppSelector((state) => state.chatReducer);
   const { message } = useAppSelector((state) => state.messageReducer);
   const dispatch = useAppDispatch();

   const toggleAside = () => {
      asideRef.current?.setToggle((prev: boolean) => !prev);
   };

   useEffect(() => {
      if (scrollRef.current) {
         scrollRef.current.scrollIntoView({ behavior: "smooth" });
      }
      return () => {};
   }, []);

   useEffect(() => {
      if (id) {
         dispatch(chatService.getChatDetails.api(id));
         dispatch(messageService.getMessages.api(id));
      }
      return () => {
         dispatch(chatActions.clearChatDetails());
      };
   }, [id]);

   if (chatDetails.isLoading || message.isLoading) {
      return <ChatLoading />;
   }
   if (!chatDetails.data) {
      return <NotFoundPage />;
   }

   const isOnline = chatDetails?.data?.members?.every((member) => onlineUsers.includes(member));
   return (
      <AsideMenu //
         ref={asideRef}
         position="right"
         aside={<ContectDetails chatDetails={chatDetails?.data} />}>
         <Header //
            title={chatDetails?.data?.name}
            event={toggleAside}
            back="/chat/contacts"
            avatar={chatDetails?.data?.avatar}
            description={
               isOnline ? ( //
                  <p className="text-green-500 font-semibold text-xs">online</p>
               ) : (
                  <p className="text-gray-400 font-semibold text-xs">offline</p>
               )
            }
            showAvatar
         />
         <MessagesPage chatDetails={chatDetails?.data} />
      </AsideMenu>
   );
}
