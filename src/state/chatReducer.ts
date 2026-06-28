import type { ChatMessage, Conversation } from '../types/chat'

export type ChatState = {
  conversations: Conversation[]
  activeConversationId: string
}

export type ChatAction =
  | { type: 'create_conversation' }
  | { type: 'select_conversation'; conversationId: string }
  | { type: 'delete_conversation'; conversationId: string }
  | { type: 'delete_message'; messageId: string }
  | { type: 'send_message'; content: string }

const DEFAULT_TITLE = '新的对话'
const WELCOME_MESSAGE =
  '你好，我已经准备好了。输入消息后按 Enter 发送，Shift+Enter 换行。'

const now = () => new Date().toISOString()

const createId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`

const createWelcomeMessage = (createdAt: string): ChatMessage => ({
  id: createId('message'),
  role: 'assistant',
  content: WELCOME_MESSAGE,
  createdAt,
})

const createConversation = (): Conversation => {
  const createdAt = now()

  return {
    id: createId('conversation'),
    title: DEFAULT_TITLE,
    updatedAt: createdAt,
    messages: [createWelcomeMessage(createdAt)],
  }
}

const createUserMessage = (content: string): ChatMessage => ({
  id: createId('message'),
  role: 'user',
  content,
  createdAt: now(),
})

const getConversationTitle = (content: string) => {
  const firstLine = content.trim().split('\n')[0]

  return firstLine.length > 18 ? `${firstLine.slice(0, 18)}...` : firstLine
}

export const createInitialChatState = (): ChatState => {
  const defaultConversation = createConversation()

  return {
    conversations: [defaultConversation],
    activeConversationId: defaultConversation.id,
  }
}

const getNextActiveConversationId = (
  conversations: Conversation[],
  deletedConversationId: string,
  activeConversationId: string,
) => {
  if (deletedConversationId !== activeConversationId) {
    return activeConversationId
  }

  const deletedIndex = conversations.findIndex(
    (conversation) => conversation.id === deletedConversationId,
  )
  const nextConversation =
    conversations[deletedIndex + 1] ?? conversations[deletedIndex - 1]

  return nextConversation?.id
}

export const chatReducer = (
  state: ChatState,
  action: ChatAction,
): ChatState => {
  switch (action.type) {
    case 'create_conversation': {
      const conversation = createConversation()

      return {
        conversations: [conversation, ...state.conversations],
        activeConversationId: conversation.id,
      }
    }

    case 'select_conversation': {
      const exists = state.conversations.some(
        (conversation) => conversation.id === action.conversationId,
      )

      return exists
        ? { ...state, activeConversationId: action.conversationId }
        : state
    }

    case 'delete_conversation': {
      const conversations = state.conversations.filter(
        (conversation) => conversation.id !== action.conversationId,
      )

      if (conversations.length === 0) {
        const conversation = createConversation()

        return {
          conversations: [conversation],
          activeConversationId: conversation.id,
        }
      }

      return {
        conversations,
        activeConversationId:
          getNextActiveConversationId(
            state.conversations,
            action.conversationId,
            state.activeConversationId,
          ) ?? conversations[0].id,
      }
    }

    case 'delete_message': {
      return {
        ...state,
        conversations: state.conversations.map((conversation) => {
          if (conversation.id !== state.activeConversationId) {
            return conversation
          }

          return {
            ...conversation,
            messages: conversation.messages.filter(
              (message) => message.id !== action.messageId,
            ),
            updatedAt: now(),
          }
        }),
      }
    }

    case 'send_message': {
      const message = createUserMessage(action.content)

      return {
        ...state,
        conversations: state.conversations.map((conversation) => {
          if (conversation.id !== state.activeConversationId) {
            return conversation
          }

          const hasUserMessage = conversation.messages.some(
            (item) => item.role === 'user',
          )

          return {
            ...conversation,
            title: hasUserMessage
              ? conversation.title
              : getConversationTitle(action.content),
            updatedAt: message.createdAt,
            messages: [...conversation.messages, message],
          }
        }),
      }
    }
  }
}
