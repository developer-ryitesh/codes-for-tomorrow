export interface IMessage {
   id: string;
   from: string;
   to: string;
   content: string;
   conversation_id: string;
   createdAt: string;
   attachments: string[];
   isRead: false;
   documentId?: string;
}
