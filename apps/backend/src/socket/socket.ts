import dotenv from "dotenv";
dotenv.config({ path: "../../../.env" });
import express, { Request } from "express";
import { Server as SocketServer } from "socket.io";
import http from "http";
import { AuthSocket } from "../middlewares/auth.middleware";
import FIREBASE from "../libs/firebase";
import { corsOptions } from "../config/cors.config";
import ContactRepository from "../repositories/contact.repository";
import { IMessage } from "../models/message.model";

const app = express();
const server = http.createServer(app);
const io = new SocketServer(server, {
   cors: corsOptions,
   maxHttpBufferSize: 200 * 1024 * 1024, // 200 mb
});
io.use(AuthSocket);
app.set("io", io);

const userSocketMap = new Map();

io.on("connection", (socket) => {
   const userID = socket.user?.id;
   if (userID) {
      userSocketMap.set(userID, socket.id);
      console.log(`${userID} connected with ${socket.id}`);
   } else {
      console.log("no user id");
   }
   //ONLINE_USERS
   io.emit("ONLINE_USERS", Array.from(userSocketMap.keys()));

   //SEND_MESSAGE
   socket.on("SEND_MESSAGE", async ({ id, to, content, conversation_id, attachments }) => {
      try {
         const payload: IMessage = {
            id,
            from: userID,
            to,
            content,
            conversation_id,
            createdAt: new Date().toISOString(),
            attachments: attachments ?? [],
            isRead: false,
         };

         io.to(getSocketIds([to, userID])).emit("RECEIVER_MESSAGE", payload);
         await FIREBASE.COLLECTION.MESSAGES.add(payload);
         const contact = await ContactRepository.getContactConversation({
            userID: to,
            conversation_id: conversation_id,
         });

         if (!contact) {
            await ContactRepository.create({
               userID: to,
               personID: userID,
            });
            io.to(getSocketIds([to])).emit("refresh_contacts");
         }
      } catch (error) {
         return;
      }
   });

   socket.on("MARK_AS_READ", async (chat) => {
      try {
         const messagesQuery = await FIREBASE.COLLECTION.MESSAGES.where("chat", "==", chat) //
            .where("to", "==", userID)
            .where("isRead", "==", false)
            .get(); //
         if (messagesQuery.empty) return;
         const batch = FIREBASE.DB.batch();
         messagesQuery.forEach((doc) => {
            batch.update(doc.ref, { isRead: true });
         });
         await batch.commit();
         io.to(getSocketIds(String(chat).split("-"))).emit("READ_RECEIPT", chat);
      } catch (error) {
         console.log("error");
      }
   });

   //TYPING
   socket.on("TYPING", (data: { members: any[]; chat: string; isTyping: boolean }) => {
      if (typeof data?.isTyping !== "boolean") return;
      const ids = getSocketIds(data.members);
      socket.to(ids).emit(
         "TYPING",
         data?.isTyping
            ? {
                 name: `${socket?.user?.first_name ?? ""} ${socket?.user?.last_name ?? ""}`.trim() || socket?.user.email,
                 avatar: "https://cdn-icons-png.flaticon.com/512/3675/3675805.png",
              }
            : "",
      );
   });

   // disconnect
   socket.on("disconnect", async () => {
      for (const [userID, socketID] of userSocketMap.entries()) {
         if (socketID === socket.id) {
            userSocketMap.delete(userID);
            io.emit("ONLINE_USERS", Array.from(userSocketMap.keys()));
            console.log(`disconnect ${userID} with socket -> ${socket.id}`);
            break;
         }
      }
   });
});

type ISocketEmitter = {
   req: Request;
   eventName: "refresh_contacts" | "REFRESH_CHANNEL";
   to: any;
   data?: any;
};

const getSocketIds = (members: any[]) => {
   const ids = members?.map((id: any) => userSocketMap.get(id));

   return ids;
};

const SocketEmitter = async ({ req, eventName, to, data }: ISocketEmitter) => {
   let io = req.app.get("io");
   io.to(getSocketIds(to)).emit(eventName, data);
};

export { app, server, SocketEmitter };
