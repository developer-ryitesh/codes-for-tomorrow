export interface IMessage {
   id: string;
   from: string;
   to: string;
   conversation_id: string;
   content: string;
   createdAt: string;
   attachments: IAttachment[];
   isRead: Boolean;
   documentId: string;
}

export interface IUnreadMessage extends IMessage {}

export interface IAttachment {
   src: string | undefined;
   type: string;
   size: number;
   name: string;
}
