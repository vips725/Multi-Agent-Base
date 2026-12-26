import React from 'react'
import { useSelector } from 'react-redux'
import { Badge } from "@/components/ui/badge"

function Nav() {
  const { selectedConversation } = useSelector(state => state.conversation)
  const { messages } = useSelector(state => state.message)
  return (
    <>
      {selectedConversation &&
        <div className='flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/90 pl-[68px] pr-4 backdrop-blur lg:px-5'>
          <div className='min-w-0 flex-1 truncate font-serif text-[17px] font-medium tracking-tight text-foreground'>
            {selectedConversation?.title || "New Chat"}
          </div>
          <Badge variant="secondary" className="hidden shrink-0 font-mono text-[11px] min-[420px]:inline-flex">
            {messages?.length} messages
          </Badge>
        </div>}
    </>
  )
}

export default Nav
