import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import type { ChatMessage } from '../types/chat'

export type MessageItemProps = {
  message: ChatMessage
  onDeleteMessage: (messageId: string) => void
}

type CopyState = 'idle' | 'copied' | 'failed'

const roleLabel: Record<ChatMessage['role'], string> = {
  assistant: 'AI',
  user: '你',
}

const formatMessageTime = (value: string) =>
  new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))

const copyWithFallback = async (content: string) => {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(content)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = content
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.append(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
}

export function MessageItem({
  message,
  onDeleteMessage,
}: MessageItemProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle')

  const handleCopyMessage = async () => {
    try {
      await copyWithFallback(message.content)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }

    window.setTimeout(() => setCopyState('idle'), 1400)
  }

  return (
    <article className="message-row" data-role={message.role}>
      <div className="message-avatar">{roleLabel[message.role]}</div>
      <div className="message-content">
        <div className="message-meta">
          <span>{roleLabel[message.role]}</span>
          <time dateTime={message.createdAt}>
            {formatMessageTime(message.createdAt)}
          </time>
        </div>
        <div className="message-bubble">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
        <div className="message-actions">
          <button type="button" onClick={handleCopyMessage}>
            {copyState === 'copied'
              ? '已复制'
              : copyState === 'failed'
                ? '复制失败'
                : '复制'}
          </button>
          <button type="button" onClick={() => onDeleteMessage(message.id)}>
            删除
          </button>
        </div>
      </div>
    </article>
  )
}
