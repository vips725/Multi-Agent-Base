import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'motion/react'
import { Bot, Code2, FileText, Globe, ImageIcon, Presentation, Sparkles } from 'lucide-react'
import MessageBubble from './MessageBubble'
import LoadingAnimation from './LoadingAnimation'

const agents = [
  { name: 'Coding', icon: Code2, color: 'from-cyan-400 to-blue-600', hint: 'Debug or build code' },
  { name: 'PDF', icon: FileText, color: 'from-rose-400 to-red-600', hint: 'Ask your documents' },
  { name: 'PPT', icon: Presentation, color: 'from-amber-400 to-orange-600', hint: 'Generate slide decks' },
  { name: 'Vision', icon: ImageIcon, color: 'from-fuchsia-400 to-pink-600', hint: 'Create images' },
  { name: 'Search', icon: Globe, color: 'from-emerald-400 to-teal-600', hint: 'Live web answers' },
  { name: 'Chat', icon: Sparkles, color: 'from-violet-500 to-purple-600', hint: 'Think anything through' },
]

function MessageList() {
    const {selectedConversation}=useSelector(state=>state.conversation)
    const {messages,isLoading}=useSelector(state=>state.message)
    const bottemRef=useRef(null)

   useEffect(()=>{
       requestAnimationFrame(()=>{
        bottemRef?.current?.scrollIntoView({ behavior:"smooth", block:"end" })
       })
   },[messages?.length,isLoading])

  const empty = messages.length==0 || !selectedConversation

  return (
    <div className='thin-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6'>
      {empty ? (
        <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-7 py-8 text-center">
           <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}
             className='flex flex-col items-center gap-3'>
               <span className='grid h-16 w-16 place-items-center rounded-[1.4rem] bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-2xl shadow-violet-600/40 float-slow'>
                 <Bot size={30} className='text-white'/>
               </span>
               <h1 className='mt-2 text-3xl font-bold tracking-tight text-slate-50'>How can <span className='gradient-text'>CortexAI</span> help?</h1>
               <p className='max-w-md text-[14px] leading-relaxed text-slate-400'>Six specialist agents, one message box. Pick an agent below the input — or leave it on Auto and just ask.</p>
           </motion.div>

           <div className='grid w-full grid-cols-2 gap-3 sm:grid-cols-3'>
            {agents.map((a,i)=>(
              <motion.div key={a.name} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}
                transition={{delay:.12+i*.07,duration:.5,ease:[0.22,1,0.36,1]}}
                className='agent-card glass rounded-2xl p-4 text-left'>
                <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${a.color} shadow-lg`}>
                  <a.icon size={16} className='text-white'/>
                </span>
                <p className='mt-3 text-[13.5px] font-semibold text-slate-100'>{a.name}</p>
                <p className='mt-0.5 text-[12px] text-slate-500'>{a.hint}</p>
              </motion.div>
            ))}
           </div>

           <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55,duration:.5}}
             className='flex flex-wrap justify-center gap-2'>
            {["Write a Netflix clone", "Explain Redis", "Build a dashboard"].map((s)=>(
              <span key={s} className='rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-slate-400'>{s}</span>
            ))}
           </motion.div>
        </div>
      ) : (
      <div className='mx-auto max-w-3xl space-y-5'>
        {messages?.map((msg,i)=>(
            <motion.div key={i} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35,ease:'easeOut'}}>
               <MessageBubble role={msg?.role} content={msg?.content} images={msg.images || []} />
            </motion.div>
        ))}
        {isLoading && <LoadingAnimation/>}
      </div>
      )}
      <div ref={bottemRef}/>
    </div>
  )
}

export default MessageList
