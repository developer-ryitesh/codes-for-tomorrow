import { Link, useNavigate, useParams } from "react-router";
import { SearchIcon } from "lucide-react";
import { AvatarProfile } from "@/shared/components";
import { useAppSelector } from "@/store/store";

export default function ContactsPage() {
   const { contact } = useAppSelector((state) => state.contactReducer);
   const { onlineUsers } = useAppSelector((state) => state.chatReducer);
   const { unreadMessages } = useAppSelector((state) => state.messageReducer);
   const { id } = useParams();
   const navigate = useNavigate();

   return (
      <>
         <div className="p-2 flex items-center justify-between">
            <span className="text-sm font-medium capitalize block">Chats</span>
            <button //
               onClick={() => navigate("/search")}
               className="rounded-full text-primary border-2 border-primary p-1">
               <SearchIcon size={9} strokeWidth={3} />
            </button>
         </div>

         <div>
            {contact.list.map((contact) => {
               const activeClass = id === contact.conversation_id ? "bg-[#F0F2F5]" : "bg-white";
               const isOnline = onlineUsers.includes(contact.id);
               const unseenMessages = unreadMessages?.filter((message) => message?.conversation_id === contact?.conversation_id);
               return (
                  <Link key={contact?.id} role="button" to={`/chat/contacts/${contact?.conversation_id}`} className={`flex items-center py-2 gap-3 hover:bg-[#F0F2F5] border-b ${activeClass}`}>
                     <div className="basis-1/4 flex justify-center">
                        <AvatarProfile //
                           src={contact?.avatar}
                           fallBackTxt={contact?.name}
                           isOnline={isOnline}
                           height="30px"
                           width="30px"
                        />
                     </div>
                     <div className="basis-1/2">
                        <span className="block text-xs">{contact?.name}</span>
                        <span className="block text-xs font-medium">{unseenMessages[unseenMessages?.length - 1]?.content}</span>
                     </div>
                     <div className="basis-1/4 flex justify-center items-center">{Boolean(unseenMessages?.length) && <span data-badge={unseenMessages?.length} />} </div>
                  </Link>
               );
            })}
         </div>
      </>
   );
}
