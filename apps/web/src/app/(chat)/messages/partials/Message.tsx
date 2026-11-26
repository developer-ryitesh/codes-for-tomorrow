import moment from "moment";
import { MediaViewer } from "@/shared/components";
import { IMessage } from "@/interfaces";

type Props = {
   message: IMessage;
   me: boolean;
};

export default function Message({ message, me }: Props) {
   return (
      <div className={me ? "text-end text-white" : "text-start"}>
         <span className="inline-flex gap-3 mb-4">
            <div>
               <div className="p-2" style={{ background: me ? "var(--primary)" : "#F5F7F9" }}>
                  {Boolean(message?.attachments?.length) && ( //
                     <MediaViewer mediaList={message?.attachments} />
                  )}
                  {message.content && (
                     <span className={`block text-sm text-start ${me ? "text-secondary" : "text-black"}  break-words whitespace-pre-wrap p-1`} style={{ maxWidth: "450px" }}>
                        {message.content}
                     </span>
                  )}
               </div>
               <div className="flex items-center mt-1 justify-end gap-2">
                  <small className={`text-[10px] block ${me ? "text-primary" : "text-black"}`}>&nbsp;&nbsp;&nbsp;&nbsp;{moment(message.createdAt).format("LT")}</small>
               </div>
            </div>
         </span>
      </div>
   );
}
