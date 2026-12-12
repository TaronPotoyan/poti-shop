export type ChatAuthor = 'user' | 'support';

export interface ChatMessage {
  id: string;
  author: ChatAuthor;
  text: string;
  createdAt: string;
}
