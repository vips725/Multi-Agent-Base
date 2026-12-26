import React from 'react'
import { useSelector } from 'react-redux'
import { Badge } from "@/components/ui/badge"

function Nav() {
  const { selectedConversation } = useSelector(state => state.conversation)
  const { messages } = useSelector(state => state.message)
  return (
    <>
      {selectedConversation &&
        <div className='flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/90 px-5 backdrop-blur'>
          <div className='truncate font-serif text-[17px] font-medium tracking-tight text-foreground'>
            {selectedConversation?.title || "New Chat"}
          </div>
          <Badge variant="secondary" className="shrink-0 font-mono text-[11px]">
            {messages?.length} messages
          </Badge>
        </div>}
    </>
  )
}

export default Nav
