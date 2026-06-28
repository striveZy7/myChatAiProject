import type { MouseEvent } from 'react'
import type { Conversation } from '../types/chat'

export type SidebarProps = {
  conversations: Conversation[]
  activeConversationId: string
  onCreateConversation: () => void
  onDeleteConversation: (conversationId: string) => void
  onSelectConversation: (conversationId: string) => void
}

const formatTime = (value: string) =>
  new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))

export function Sidebar({
  conversations,
  activeConversationId,
  onCreateConversation,
  onDeleteConversation,
  onSelectConversation,
}: SidebarProps) {
  const handleDeleteConversation = (
    event: MouseEvent<HTMLButtonElement>,
    conversationId: string,
  ) => {
    event.stopPropagation()
    onDeleteConversation(conversationId)
  }

  return (
    <aside className="sidebar" aria-label="对话列表">
      <div className="sidebar-header">
        <span className="brand-mark" aria-hidden="true">
          AI
        </span>
        <div>
          <strong>Local Chat</strong>
          <p>本地会话</p>
        </div>
      </div>
      <button
        className="new-conversation-button"
        type="button"
        onClick={onCreateConversation}
      >
        + 新建会话
      </button>
      <nav className="conversation-list">
        {conversations.map((conversation) => (
          <div
            className="conversation-item"
            data-active={conversation.id === activeConversationId}
            key={conversation.id}
          >
            <button
              className="conversation-select"
              type="button"
              onClick={() => onSelectConversation(conversation.id)}
            >
              <span>{conversation.title}</span>
              <small>{formatTime(conversation.updatedAt)}</small>
            </button>
            <button
              aria-label={`删除${conversation.title}`}
              className="conversation-delete"
              type="button"
              onClick={(event) =>
                handleDeleteConversation(event, conversation.id)
              }
            >
              ×
            </button>
          </div>
        ))}
      </nav>
    </aside>
  )
}
