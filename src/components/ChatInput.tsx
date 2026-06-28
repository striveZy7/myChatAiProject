import { useState } from 'react'
import type { KeyboardEvent } from 'react'

export type ChatInputProps = {
  onSendMessage: (content: string) => void
}

export function ChatInput({ onSendMessage }: ChatInputProps) {
  const [value, setValue] = useState('')

  const sendMessage = () => {
    const content = value.trim()

    if (!content) {
      return
    }

    onSendMessage(content)
    setValue('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  return (
    <form
      className="chat-input"
      onSubmit={(event) => {
        event.preventDefault()
        sendMessage()
      }}
    >
      <textarea
        aria-label="输入消息"
        placeholder="输入消息..."
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" disabled={!value.trim()}>
        发送
      </button>
    </form>
  )
}
