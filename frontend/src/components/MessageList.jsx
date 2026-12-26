import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'motion/react'
import { Code2, FileText, Globe, ImageIcon, MessageSquare, Presentation } from 'lucide-react'
import MessageBubble from './MessageBubble'
import LoadingAnimation from './LoadingAnimation'

const agents = [
  { name: 'Chat', icon: MessageSquare, hint: 'Think anything through' },
  { name: 'Coding', icon: Code2, hint: 'Debug or build code' },
  { name: 'PDF', icon: FileText, hint: 'Ask your documents' },
  { name: 'PPT', icon: Presentation, hint: 'Generate slide decks' },
  { name: 'Vision', icon: ImageIcon, hint: 'Create images' },
  { name: 'Search', icon: Globe, hint: 'Live web answers' },
]

function MessageList() {
    const { selectedConversation } = useSelector(state => state.conversation)
    const { messages, isLoading } = useSelector(state => state.message)
    const bottemRef = useRef(null)

    useEffect(() => {
        requestAnimationFrame(() => {
            bottemRef?.current?.scrollIntoView({ behavior: "smooth", block: "end" })
        })
    }, [messages?.length, isLoading])

    const empty = messages.length == 0 || !selectedConversation

    return (
        <div className='thin-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6'>
            {empty ? (
                <div className="mx-auto flex h-full max-w-2xl flex-col justify-center py-8">
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="font-mono text-xs uppercase tracking-widest text-accent">CortexAI</p>
                        <h1 className='mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl'>
                            How can I help?
                        </h1>
                        <p className='mt-4 max-w-lg leading-relaxed text-muted-foreground'>
                            Six specialist agents, one message box. Pick an agent in the
                            composer, or leave it on Auto and just ask.
                        </p>
                    </motion.div>

                    <div className='mt-10 divide-y divide-border border-y border-border'>
                        {agents.map((a, i) => (
                            <motion.div key={a.name}
                                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: .15 + i * .06, duration: .45, ease: "easeOut" }}
                                className='flex items-baseline gap-4 py-3.5'>
                                <a.icon size={16} className='translate-y-0.5 shrink-0 text-accent' />
                                <span className='w-20 shrink-0 font-serif text-[17px] font-medium text-foreground'>{a.name}</span>
                                <span className='text-sm text-muted-foreground'>{a.hint}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: .6, duration: .5 }}
                        className='mt-8 font-mono text-xs text-muted-foreground'>
                        Try: “Write a Netflix clone” · “Explain Redis” · “Build a dashboard”
                    </motion.p>
                </div>
            ) : (
                <div className='mx-auto max-w-3xl space-y-6'>
                    {messages?.map((msg, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: .3, ease: 'easeOut' }}>
                            <MessageBubble role={msg?.role} content={msg?.content} images={msg.images || []} />
                        </motion.div>
                    ))}
                    {isLoading && <LoadingAnimation />}
                </div>
            )}
            <div ref={bottemRef} />
        </div>
    )
}

export default MessageList
