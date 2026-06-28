import type { ChatMessage } from '../types/chat'
import { MessageItem } from './MessageItem'

export type MessageListProps = {
  messages: ChatMessage[]
  onDeleteMessage: (messageId: string) => void
}

export function MessageList({
  messages,
  onDeleteMessage,
}: MessageListProps) {
  return (
    <div className="message-list" aria-live="polite">
      {messages.map((message) => (
        <MessageItem
          key={message.id}
          message={message}
          onDeleteMessage={onDeleteMessage}
        />
      ))}
    </div>
  )
}
