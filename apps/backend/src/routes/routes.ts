import { Router } from "express";
import { Login } from "../app/auth/login/login.controller";
import { Logout } from "../app/auth/logout/logout.controller";
import { Register } from "../app/auth/register/register.controller";
import { Session } from "../app/auth/session/session.controller";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { SearchUser } from "../app/user/search/search-user.controller";
import { GetContacts } from "../app/user/contacts/get-contacts/get-contacts.controller";
import { AddContact } from "../app/user/contacts/add-contact/add-contact.controller";
import { DeleteContact } from "../app/user/contacts/delete-contact/delete-contact.controller";
import { ChatDetails } from "../app/chat/get-chat-details/get-chat-details.controller";
import { GetMessages } from "../app/chat/get-messages/get-messages.controller";
import { Profile } from "../app/user/profile/profile.controller";

const router = Router();

router.use(
   "/auth",
   (function () {
      router.post("/login", Login);
      router.post("/register", Register);
      router.post("/logout", [AuthMiddleware], Logout);
      router.get("/session", [AuthMiddleware], Session);
      return router;
   })(),
);

router.use(
   "/user",
   (function () {
      router.get("/search", [AuthMiddleware], SearchUser);
      router.patch("/profile", [AuthMiddleware], Profile);
      router.get("/get-contacts", [AuthMiddleware], GetContacts);
      router.post("/add-contact", [AuthMiddleware], AddContact);
      router.delete("/delete-contact/:id", [AuthMiddleware], DeleteContact);
      return router;
   })(),
);

router.use(
   "/chat",
   (function () {
      router.get("/chat-details/:id", [AuthMiddleware], ChatDetails);
      router.get("/messages/:id", [AuthMiddleware], GetMessages);
      return router;
   })(),
);

//
export default router;
