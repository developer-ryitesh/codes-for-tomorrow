import { messaging } from "@/lib/firebase/firebase";
import { chatActions } from "@/services/chat.service";
import { contactService } from "@/services/contect.service";
import { messageActions } from "@/services/message.service";
import { useAppDispatch, useAppSelector } from "@/store/store";
import sounds from "@/assets/audios/sounds";
import { onMessage } from "firebase/messaging";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { IMessage } from "@/interfaces";

export default function useHandlerWS() {
   const { session } = useAppSelector((state) => state.authReducer);
   const { chatDetails } = useAppSelector((state) => state.chatReducer);
   const dispatch = useAppDispatch();

   //Online User
   const onlineUser = (data: string[]) => {
      dispatch(chatActions.setOnlineUsers(data));
   };

   //Receive Message
   const receiveMessage = async (message: IMessage) => {
      if (chatDetails?.data?.conversation_id === message?.conversation_id || chatDetails?.data?.id === message?.from) {
         dispatch(messageActions.setMessages(message));
         if (session?.data?.id !== message?.from) {
            new Audio(sounds.received).play();
         }
         return;
      }
      new Audio(sounds.alert).play();
      dispatch(messageActions.setUnreadMessages(message));
      toast(`send new message`, {
         style: {
            borderRadius: "30px",
            background: "#333",
            color: "#fff",
         },
      });
   };

   //Refresh Contacts
   const refreshContacts = () => {
      dispatch(contactService.getContacts.api());
   };

   //typing
   const typing = (data: { name: string; avatar: string }) => {
      dispatch(chatActions.setTyping(data));
   };

   useEffect(() => {
      onMessage(messaging, (_) => {
         // dispatch(
         //    notificationAction.setINotification({
         //       notificationId: args?.data?.notificationId as string,
         //       title: args?.notification?.title,
         //       body: args?.notification?.body,
         //       date: args?.data?.date as string,
         //       url: args?.data?.url as string,
         //    })
         // );
      });
      return () => {};
   }, []);

   return { onlineUser, receiveMessage, refreshContacts, typing };
}
