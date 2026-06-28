import { useMemo, useReducer } from 'react'
import {
  chatReducer,
  createInitialChatState,
} from '../state/chatReducer'
import { ChatInput } from './ChatInput'
import { MessageList } from './MessageList'
import { Sidebar } from './Sidebar'

export function ChatPage() {
  const [state, dispatch] = useReducer(
    chatReducer,
    undefined,
    createInitialChatState,
  )

  const activeConversation = useMemo(
    () =>
      state.conversations.find(
        (conversation) => conversation.id === state.activeConversationId,
      ) ?? state.conversations[0],
    [state.activeConversationId, state.conversations],
  )

  return (
    <main className="chat-shell">
      <Sidebar
        conversations={state.conversations}
        activeConversationId={state.activeConversationId}
        onCreateConversation={() => dispatch({ type: 'create_conversation' })}
        onDeleteConversation={(conversationId) =>
          dispatch({ type: 'delete_conversation', conversationId })
        }
        onSelectConversation={(conversationId) =>
          dispatch({ type: 'select_conversation', conversationId })
        }
      />
      <section className="chat-main" aria-label={activeConversation.title}>
        <header className="chat-header">
          <div>
            <h1>{activeConversation.title}</h1>
            <p>{activeConversation.messages.length} 条消息</p>
          </div>
        </header>
        <MessageList
          messages={activeConversation.messages}
          onDeleteMessage={(messageId) =>
            dispatch({ type: 'delete_message', messageId })
          }
        />
        <ChatInput
          onSendMessage={(content) => dispatch({ type: 'send_message', content })}
        />
      </section>
    </main>
  )
}
